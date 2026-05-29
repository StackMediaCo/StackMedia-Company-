import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Calendar, 
  Hourglass, 
  ShieldCheck, 
  Briefcase, 
  Clock, 
  Globe, 
  Monitor, 
  Settings, 
  Smartphone, 
  MessageSquare, 
  HelpCircle, 
  Rocket, 
  Layers, 
  Sliders, 
  Maximize2,
  DollarSign,
  Activity,
  UserCheck,
  Heart,
  Play,
  Pause,
  Volume2,
  Check,
  Lock
} from "lucide-react";
import { getSubServiceInfo } from "../data/expandedMenuData";
// @ts-ignore
import humanMetaAdImg from "../assets/images/human_meta_ad_1779711893756.png";
// @ts-ignore
import metaDashboardImg from "../assets/images/meta_dashboard_1779711920984.png";

const getImgSrc = (img: any): string => {
  if (!img) return "";
  if (typeof img === "string") return img;
  return img.src || "";
};

interface DynamicSubPageProps {
  subPageId: string;
  subPageTitle: string;
  onOpenContact: () => void;
  onBack: () => void;
  // Allows navigating to another subpage inside our dynamic page
  onNavigateToSubpage: (id: string, title: string) => void;
}

export default function DynamicSubPage({ 
  subPageId, 
  subPageTitle, 
  onOpenContact, 
  onBack,
  onNavigateToSubpage 
}: DynamicSubPageProps) {
  
  // Clean scroll to top when page mounts/changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [subPageId]);

  // Determine which widget category to show
  const isService = [
    "meta-ads", "google-ads", "tiktok-ads", "youtube-ads", "snapchat-ads", 
    "pinterest-ads", "linkedin-ads", "retargeting-ads", "search-engine-optimization", 
    "google-business-profile", "local-seo", "technical-seo", "ecommerce-seo", "link-building",
    "social-media-marketing", "content-creation", "influencer-marketing", "community-management", 
    "short-form-video", "social-media-audit", "web-development", "app-development", 
    "landing-page-design", "ecommerce-store", "website-redesign", "framer-webflow",
    "logo-brand-identity", "brand-strategy", "graphic-design", "ad-creative-design", "video-production",
    "email-marketing", "sms-marketing", "marketing-automation", "crm-setup-management",
    "digital-marketing-audit", "growth-strategy", "competitor-analysis", "monthly-retainer-management",
    "ai-chatbot-setup", "ai-content-strategy", "workflow-automation", "ai-ad-optimization", "chatgpt-claude-integration"
  ].includes(subPageId.toLowerCase()) || subPageId.startsWith("services-") || subPageId.startsWith("ai-");

  // 1. Service Subpage Data loader
  const serviceInfo = isService ? getSubServiceInfo(subPageId, subPageTitle) : null;

  // States for interactive simulated video walkthrough player
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoPlaySecs, setVideoPlaySecs] = useState(0);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  // Helper to parse "11 Mins 45 Secs" into actual seconds dynamically
  const getDurationSeconds = (durStr: string): number => {
    if (!durStr) return 265;
    const minMatch = durStr.match(/(\d+)\s*(?:Mins?|minutes?|Min|min)/i);
    const secMatch = durStr.match(/(\d+)\s*(?:Secs?|seconds?|Sec|sec)/i);
    const mins = minMatch ? parseInt(minMatch[1], 10) : 8;
    const secs = secMatch ? parseInt(secMatch[1], 10) : 40;
    return mins * 60 + secs;
  };

  const formatPlayTime = (totalSecs: number): string => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins < 10 ? '0' + mins : mins}:${secs < 10 ? '0' + secs : secs}`;
  };

  const totalDurationSecs = serviceInfo ? getDurationSeconds(serviceInfo.videoWalkthrough.duration) : 265;

  // Sync HTML5 video play/pause loop depending on current state
  useEffect(() => {
    if (videoRef.current && !isBuffering) {
      if (isVideoPlaying) {
        videoRef.current.play().catch(err => {
          console.warn("Video play was caught:", err);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isVideoPlaying, isBuffering]);

  // Unified effect to reset state when switching services - NO AUTOPLAY on view open!
  useEffect(() => {
    if (typeof window !== "undefined") {
      const synth = window.speechSynthesis;
      if (synth) {
        synth.cancel(); // Abort previous voice speaking output immediately
      }
    }

    // Initialize/Reset states for the new service selected - START PAUSED & IDLE
    setVideoPlaySecs(0);
    setIsBuffering(false);
    setIsVideoPlaying(false);

    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.pause();
    }

    return () => {
      if (typeof window !== "undefined") {
        const synth = window.speechSynthesis;
        if (synth) {
          synth.cancel();
        }
      }
    };
  }, [subPageId]);

  // Simulate active video timeline progress when played and not buffering
  useEffect(() => {
    let timer: any;
    if (isVideoPlaying && !isBuffering) {
      timer = setInterval(() => {
        setVideoPlaySecs(prev => (prev >= totalDurationSecs ? 0 : prev + 1));
      }, 1050);
    }
    return () => clearInterval(timer);
  }, [isVideoPlaying, isBuffering, totalDurationSecs]);

  // Handle play/pause toggles with bespoke live buffering simulation
  const handlePlayToggle = () => {
    if (isBuffering) return; // Do not interrupt during buffering indicator sequences
    
    const nextPlayingState = !isVideoPlaying;

    if (nextPlayingState) {
      // Allow custom micro buffering delay for authentic user interaction
      setIsBuffering(true);
      if (typeof window !== "undefined") {
        const synth = window.speechSynthesis;
        if (synth) synth.cancel();
      }

      setTimeout(() => {
        setIsBuffering(false);
        setIsVideoPlaying(true);

        // Auto play HTML5 video element on successful buffer exit
        if (videoRef.current) {
          videoRef.current.play().catch(err => {
            console.log("HTML5 Video playback error:", err);
          });
        }

        // Voice narrative starts cleanly after buffering
        if (typeof window !== "undefined" && !isVideoMuted && serviceInfo) {
          const synth = window.speechSynthesis;
          if (synth) {
            synth.cancel();
            const textToSpeak = `Starting walkthrough brief for ${serviceInfo.title}. ${serviceInfo.tagline}. Today we cover: ${serviceInfo.videoWalkthrough.title}. Let's break down the walkthrough track nodes. Topic one: ${serviceInfo.videoWalkthrough.topics[0] || ""}. Topic two: ${serviceInfo.videoWalkthrough.topics[1] || ""}. Topic three: ${serviceInfo.videoWalkthrough.topics[2] || ""}. Playback initialized.`;
            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            
            const voices = synth.getVoices();
            const optimalVoice = voices.find(v => 
              v.lang.startsWith("en") && 
              (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Premium") || v.name.includes("Microsoft") || v.name.includes("Samantha"))
            ) || voices.find(v => v.lang.startsWith("en"));

            if (optimalVoice) {
              utterance.voice = optimalVoice;
            }
            utterance.rate = 1.05;
            utterance.pitch = 1.0;
            synth.speak(utterance);
          }
        }
      }, 750); // Fluid tactile wait
    } else {
      setIsVideoPlaying(false);
      if (videoRef.current) {
        videoRef.current.pause();
      }
      if (typeof window !== "undefined") {
        const synth = window.speechSynthesis;
        if (synth) {
          synth.cancel();
        }
      }
    }
  };

  // Handle mute/unmute toggle
  const handleMuteToggle = () => {
    const nextMutedState = !isVideoMuted;
    setIsVideoMuted(nextMutedState);

    if (typeof window !== "undefined") {
      const synth = window.speechSynthesis;
      if (synth) {
        if (nextMutedState) {
          synth.cancel();
        } else if (isVideoPlaying && !isBuffering && serviceInfo) {
          synth.cancel();
          const textToSpeak = `Speech synthesis active. Summarizing ${serviceInfo.title} metrics.`;
          const utterance = new SpeechSynthesisUtterance(textToSpeak);
          
          const voices = synth.getVoices();
          const optimalVoice = voices.find(v => 
            v.lang.startsWith("en") && 
            (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Premium") || v.name.includes("Microsoft") || v.name.includes("Samantha"))
          ) || voices.find(v => v.lang.startsWith("en"));

          if (optimalVoice) {
            utterance.voice = optimalVoice;
          }
          utterance.rate = 1.05;
          synth.speak(utterance);
        }
      }
    }
  };

  // 2. State for Interactive ROI Calculator (for service detail pages)
  const [budget, setBudget] = useState<number>(5000);
  const [cpc, setCpc] = useState<number>(1.25);
  const [aov, setAov] = useState<number>(85);
  const convRateValue = parseFloat(serviceInfo?.conversionBenchmark || "3.5");
  const estClicks = Math.round(budget / cpc);
  const estConversions = Math.round(estClicks * (convRateValue / 100));
  const estRevenue = estConversions * aov;
  const estProfit = estRevenue - budget;
  const estROAS = budget > 0 ? (estRevenue / budget).toFixed(1) : "0.0";

  // Category: SEO & Local states
  const [seoArticles, setSeoArticles] = useState<number>(12);
  const [seoBaseTraffic, setSeoBaseTraffic] = useState<number>(5000);
  const [seoDomainAuthority, setSeoDomainAuthority] = useState<number>(30);
  const [seoMonths, setSeoMonths] = useState<number>(12);

  // Category: Social Media states
  const [smmBaseFollowers, setSmmBaseFollowers] = useState<number>(15000);
  const [smmWeeklyPosts, setSmmWeeklyPosts] = useState<number>(5);
  const [smmEngagementRate, setSmmEngagementRate] = useState<number>(3.5);
  const [smmProductionTier, setSmmProductionTier] = useState<number>(2);

  // Category: Development states
  const [devLoadSpeed, setDevLoadSpeed] = useState<number>(3.5);
  const [devMonthlyVisitors, setDevMonthlyVisitors] = useState<number>(25000);
  const [devAov, setDevAov] = useState<number>(120);

  // Category: Branding & Creative states
  const [brandAssets, setBrandAssets] = useState<number>(40);
  const [brandChannels, setBrandChannels] = useState<number>(3);
  const [brandRecall, setBrandRecall] = useState<number>(45);
  const [brandMatch, setBrandMatch] = useState<number>(70);

  // Category: Email & Automation states
  const [emailSubscribers, setEmailSubscribers] = useState<number>(10000);
  const [emailOpenRate, setEmailOpenRate] = useState<number>(22);
  const [emailClickRate, setEmailClickRate] = useState<number>(3.8);
  const [emailLeadValue, setEmailLeadValue] = useState<number>(95);

  // Category: AI & Automation states
  const [aiDailyTickets, setAiDailyTickets] = useState<number>(150);
  const [aiHandlingCost, setAiHandlingCost] = useState<number>(8.5);
  const [aiAutonomyRate, setAiAutonomyRate] = useState<number>(75);

  // Category: Consulting & Strategy states
  const [consultRevenue, setConsultRevenue] = useState<number>(2500000);
  const [consultEfficiency, setConsultEfficiency] = useState<number>(60);
  const [consultRisk, setConsultRisk] = useState<number>(35);
  const [consultDuration, setConsultDuration] = useState<number>(6);

  // 3. State for Page-Speed & SEO Scanner (Free Tools)
  const [auditDomain, setAuditDomain] = useState("");
  const [auditProgress, setAuditProgress] = useState<string[]>([]);
  const [auditStep, setAuditStep] = useState(0);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<any | null>(null);

  const startAudit = () => {
    if (!auditDomain) return;
    setIsAuditing(true);
    setAuditStep(0);
    setAuditProgress(["Initializing connection stream..."]);
    setAuditResult(null);

    const steps = [
      { text: "Resolving secure nameserver handshake...", delay: 800 },
      { text: "Parsing SSL authority certificate...", delay: 1500 },
      { text: "Scanning CSS stylesheet & DOM rendering efficiency...", delay: 2200 },
      { text: "Analyzing unoptimized desktop images...", delay: 2900 },
      { text: "Compiling mobile Core Web Vitals index...", delay: 3600 },
      { text: "Done! Constructing high contrast scorecard panel.", delay: 4200 }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setAuditProgress(prev => [...prev, step.text]);
        setAuditStep(idx + 1);
        if (idx === steps.length - 1) {
          setIsAuditing(false);
          setAuditResult({
            score: Math.floor(Math.random() * 15) + 81, // 81-95 score
            vitals: {
              lcp: (Math.random() * 1.5 + 0.8).toFixed(1) + "s",
              fid: Math.floor(Math.random() * 30 + 12) + "ms",
              cls: (Math.random() * 0.15).toFixed(2)
            },
            issues: [
              "4 large images are uncompressed (-1.2 MB unallocated payload)",
              "Unused CSS variables are blocking initial paint indices",
              "Missing viewport optimization tags on secondary checkout screens"
            ],
            positives: [
              "Secure HTTPS encryption parameters declared successfully",
              "Valid meta description and hierarchical H1 tag clusters present",
              "Fast server-response speed below standard 200ms latency threshold"
            ]
          });
        }
      }, step.delay);
    });
  };

  // 4. Time selection for Book a Call Calendar
  const [selectedDate, setSelectedDate] = useState<string>("Wed, May 27");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [bookingForm, setBookingForm] = useState({ name: "", email: "", brief: "" });
  const [bookingCompleted, setBookingCompleted] = useState(false);

  const dates = ["Tue, May 26", "Wed, May 27", "Thu, May 28", "Fri, May 29", "Mon, Jun 01"];
  const timeSlots = ["09:30 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"];

  // 5. General Enquiry Form state
  const [enquiryForm, setEnquiryForm] = useState({ 
    step: 1, name: "", email: "", goal: "ROI Scaling", budget: "$5k-$10k", desc: "" 
  });
  const [enquirySent, setEnquirySent] = useState(false);

  // 6. State for active FAQs Accordion
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(null);
  const faqs = [
    { q: "How long does it take to see tangible ROI results?", a: "For Paid Advertising (Meta or Google Ads), we usually yield positive ROAS metrics inside the initial 14-21 days of deployment. For organic channels like SEO and Link Building, true compounding traffic scale begins pointing upward within 60 to 90 days." },
    { q: "Do you integrate with our existing sales CRM systems?", a: "Yes, our engineering team constructs fully compliant custom secure middleware pipelines to synchronize raw leads directly into HubSpot, Salesforce, Zoho, or custom Webhook listeners on the fly with no additional billing." },
    { q: "What benchmarks do you guarantee inside your retainer?", a: "We pledge custom contract SLAs based on qualified acquisition conversions, cost per meeting metrics, and Web Speed index goals (typically targeting Core Web Vitals above 90+ on desktop checks)." },
    { q: "Who handles ad creative production and copy scripting?", a: "Our dedicated Branding & Creative squad takes full authority over scripting, storyboarding, UGC creator outreach, high contrast graphic slides, and studio vector brand alignment." }
  ];

  // 7. State for active Work subpages interactive calculators & dashboards
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [roiAdSpend, setRoiAdSpend] = useState(15000);
  const [roiVertical, setRoiVertical] = useState("ecommerce");
  const [portfolioTag, setPortfolioTag] = useState("all");
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [hoveredPortfolioItem, setHoveredPortfolioItem] = useState<number | null>(null);

  // 7. State for active Industries we serve Tab
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const industries = [
    {
      name: "Luxury E-Commerce",
      stats: "+148% Conversion Average",
      approach: "Deploying high aesthetic Framer layouts paired with visual UGC Meta narratives to craft unmatched pricing authority.",
      cases: ["Glossy Skincare Launch", "Sitemark Apparel Scale"]
    },
    {
      name: "B2B Tech & SaaS",
      stats: "7.2% Form Booking Ratio",
      approach: "Using hyper-intent LinkedIn sponsored loops paired with PDF whitepaper lead capture funnels targeting decision makers.",
      cases: ["Automation CRM Launch", "Chain Crypto Metrics"]
    },
    {
      name: "Consumer Products",
      stats: "5.4x Average ROAS Scale",
      approach: "Triggering viral TikTok micro-campaign formats combined with seamless native checkouts and retargeting hooks.",
      cases: ["Leafe Beverage Pipeline", "Penta Wellness Launch"]
    }
  ];

  const renderInteractiveCalculatorAndCharts = () => {
    const category = serviceInfo?.category || "";

    if (category === "Paid Advertising") {
      const conversionRatePercent = convRateValue;
      return (
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#10B981] block uppercase">
              Paid Ad Performance Simulator
            </span>
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              {serviceInfo.title} ROI Model
            </h4>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            {/* Budget */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Monthly Budget</span>
                <span className="text-white font-bold">${budget.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="1000" 
                max="100000" 
                step="500" 
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* CPC */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Target Cost-per-Click (CPC)</span>
                <span className="text-white font-bold">${cpc.toFixed(2)}</span>
              </div>
              <input 
                type="range" 
                min="0.15" 
                max="8.00" 
                step="0.05" 
                value={cpc}
                onChange={(e) => setCpc(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* AOV */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Average Order Value (AOV)</span>
                <span className="text-white font-bold">${aov}</span>
              </div>
              <input 
                type="range" 
                min="15" 
                max="1500" 
                step="5" 
                value={aov}
                onChange={(e) => setAov(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          </div>

          {/* Glow Funnel Visual Chart */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3">
            <span className="text-[8px] font-mono tracking-widest text-[#F5F5F5]/60 uppercase block">Interactive Acquisition Funnel</span>
            <div className="relative h-24 flex flex-col justify-between pt-1">
              {/* Layer 1: Impressions */}
              <div className="relative h-5 bg-neutral-800 rounded-lg flex items-center justify-between px-3 overflow-hidden">
                <div className="absolute left-0 top-0 h-full bg-emerald-500/10" style={{ width: '100%' }}></div>
                <span className="font-mono text-[9px] text-neutral-300 relative z-10 uppercase">1. Ad Impressions</span>
                <span className="font-mono text-[10px] text-white font-bold relative z-10">{(estClicks * 25).toLocaleString()}</span>
              </div>
              {/* Layer 2: Clicks */}
              <div className="relative h-5 bg-neutral-800 rounded-lg flex items-center justify-between px-3 overflow-hidden">
                <div className="absolute left-0 top-0 h-full bg-emerald-500/20" style={{ width: '75%' }}></div>
                <span className="font-mono text-[9px] text-neutral-300 relative z-10 uppercase">2. Targeted Clicks</span>
                <span className="font-mono text-[10px] text-white font-bold relative z-10">{estClicks.toLocaleString()}</span>
              </div>
              {/* Layer 3: Conversions */}
              <div className="relative h-5 bg-neutral-800 rounded-lg flex items-center justify-between px-3 overflow-hidden">
                <div className="absolute left-0 top-0 h-full bg-emerald-500/40" style={{ width: '45%' }}></div>
                <span className="font-mono text-[9px] text-neutral-300 relative z-10 uppercase">3. Converted Customers</span>
                <span className="font-mono text-[10px] text-emerald-400 font-bold relative z-10">{estConversions.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-zinc-400 font-mono border-t border-neutral-800 pt-2 pb-0.5">
              <span>Benchmark CR: <strong>{conversionRatePercent}%</strong></span>
              <span>Cost Per Acquisition (CAC): <strong>${(budget / (estConversions || 1)).toFixed(2)}</strong></span>
            </div>
          </div>

          {/* Forecast Box */}
          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Ad Revenue Output</span>
              <p className="text-lg font-bold text-white">${estRevenue.toLocaleString()}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Estimated ROAS</span>
              <p className="text-lg font-bold text-emerald-400">{estROAS}x ROI</p>
            </div>
          </div>
        </div>
      );
    }

    if (category === "SEO & Local") {
      const growthFactor = 1 + (seoArticles * 2.2) / 100;
      const targetTraffic = Math.round(seoBaseTraffic * Math.pow(growthFactor, seoMonths / 3) * (1 + (seoDomainAuthority - 20) / 150));
      const valueOfOrganicTraffic = Math.round(targetTraffic * 1.15);
      const netTrafficDiff = targetTraffic - seoBaseTraffic;

      return (
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#3B82F6] block uppercase">
              SEO Traffic Compounding Forecast
            </span>
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              {serviceInfo.title} Growth Blueprint
            </h4>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            {/* Current Traffic */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Current Monthly Traffic</span>
                <span className="text-white font-bold">{seoBaseTraffic.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="1000" 
                max="100000" 
                step="1000" 
                value={seoBaseTraffic}
                onChange={(e) => setSeoBaseTraffic(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            {/* Articles Per Month */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Monthly Content Production</span>
                <span className="text-white font-bold">{seoArticles} Articles / Mo</span>
              </div>
              <input 
                type="range" 
                min="2" 
                max="60" 
                step="1" 
                value={seoArticles}
                onChange={(e) => setSeoArticles(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            {/* Domain Authority */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Target Authority Rank (DA)</span>
                <span className="text-white font-bold">{seoDomainAuthority} / 100</span>
              </div>
              <input 
                type="range" 
                min="15" 
                max="95" 
                step="1" 
                value={seoDomainAuthority}
                onChange={(e) => setSeoDomainAuthority(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            {/* Timeline duration Months */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">SEO Execution Timeline</span>
                <span className="text-white font-bold">{seoMonths} Months</span>
              </div>
              <input 
                type="range" 
                min="3" 
                max="24" 
                step="1" 
                value={seoMonths}
                onChange={(e) => setSeoMonths(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          </div>

          {/* S-curve chart SVG */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-2">
            <span className="text-[8px] font-mono tracking-widest text-[#F5F5F5]/60 uppercase block">Compounding Growth Curve</span>
            <div className="h-24 w-full pt-1 flex items-end">
              <svg className="w-full h-full text-blue-400" viewBox="0 0 100 35" fill="none" preserveAspectRatio="none">
                <line x1="0" y1="10" x2="100" y2="10" stroke="#2a2a2a" strokeDasharray="2 2" />
                <line x1="0" y1="22" x2="100" y2="22" stroke="#2a2a2a" strokeDasharray="2 2" />
                <path 
                  d="M 0 32 Q 30 30, 60 18 T 100 2" 
                  stroke="url(#blue-grad)" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                />
                <circle cx="100" cy="2" r="2.5" fill="#60A5FA" className="animate-pulse" />
                <defs>
                  <linearGradient id="blue-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#60A5FA" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="flex items-center justify-between text-[9px] text-zinc-400 font-mono border-t border-neutral-800 pt-2 pb-0.5">
              <span>Start: <strong>{seoBaseTraffic.toLocaleString()}</strong></span>
              <span>Est Increase: <strong>+{netTrafficDiff.toLocaleString()}</strong></span>
            </div>
          </div>

          {/* Calculated Output */}
          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Organic Traffic Goal</span>
              <p className="text-lg font-bold text-white">{targetTraffic.toLocaleString()} / Mo</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Organic Value Equiv.</span>
              <p className="text-lg font-bold text-blue-400">${valueOfOrganicTraffic.toLocaleString()}/Mo</p>
            </div>
          </div>
        </div>
      );
    }

    if (category === "Social Media") {
      const rawPosts = smmWeeklyPosts * 4;
      const reachMultiplier = smmProductionTier === 1 ? 5.2 : smmProductionTier === 2 ? 10.4 : smmProductionTier === 3 ? 18.0 : 34.5;
      const totalViewsResult = Math.round(smmBaseFollowers * rawPosts * (smmEngagementRate / 100) * reachMultiplier);
      const conversionProductValue = Math.round(totalViewsResult * 0.004);

      return (
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#C084FC] block uppercase">
              Social Reach & Virality Forecaster
            </span>
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              {serviceInfo.title} Impact Model
            </h4>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            {/* Followers */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Social Follower Base</span>
                <span className="text-white font-bold">{smmBaseFollowers.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="2000" 
                max="250000" 
                step="2000" 
                value={smmBaseFollowers}
                onChange={(e) => setSmmBaseFollowers(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {/* Weekly Posts */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Weekly Posts/Reels Volume</span>
                <span className="text-white font-bold">{smmWeeklyPosts} Posts/Wk</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="15" 
                step="1" 
                value={smmWeeklyPosts}
                onChange={(e) => setSmmWeeklyPosts(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {/* Engagement rate */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Target Interactive Engagement</span>
                <span className="text-white font-bold">{smmEngagementRate.toFixed(1)}%</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="12.0" 
                step="0.1" 
                value={smmEngagementRate}
                onChange={(e) => setSmmEngagementRate(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {/* Production Quality tier */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Production Intensity Tier</span>
                <span className="text-white font-bold">Tier {smmProductionTier} (x{reachMultiplier.toFixed(1)} multiplier)</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="4" 
                step="1" 
                value={smmProductionTier}
                onChange={(e) => setSmmProductionTier(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>
          </div>

          {/* Bar metrics visual */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3">
            <span className="text-[8px] font-mono tracking-widest text-[#F5F5F5]/60 uppercase block">Viral Velocity Distribution</span>
            <div className="grid grid-cols-4 gap-2 items-end h-16 pt-1">
              {/* Std Agency */}
              <div className="space-y-1 text-center">
                <div className="bg-neutral-800 h-6 w-full rounded-md flex items-end overflow-hidden">
                  <div className="bg-neutral-700 h-1/2 w-full"></div>
                </div>
                <span className="text-[7.5px] font-mono text-zinc-500 block">Organic</span>
              </div>
              {/* SMM Tier 1 */}
              <div className="space-y-1 text-center">
                <div className="bg-neutral-800 h-10 w-full rounded-md flex items-end overflow-hidden">
                  <div className="bg-[#A855F7]/35 h-[40%] w-full flex-shrink-0"></div>
                </div>
                <span className="text-[7.5px] font-mono text-zinc-500 block">Tier 1</span>
              </div>
              {/* Current config */}
              <div className="space-y-1 text-center">
                <div className="bg-neutral-800 h-14 w-full rounded-md flex items-end overflow-hidden border border-[#C084FC]/30">
                  <div className="bg-[#C084FC] h-full w-full"></div>
                </div>
                <span className="text-[7.5px] font-mono text-[#C084FC] font-semibold block">Config</span>
              </div>
              {/* High viral max */}
              <div className="space-y-1 text-center">
                <div className="bg-neutral-800 h-16 w-full rounded-md flex items-end overflow-hidden">
                  <div className="bg-[#E9D5FF]/20 h-[95%] w-full text-center"></div>
                </div>
                <span className="text-[7.5px] font-mono text-zinc-500 block">Mega</span>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Estimated Views Reach</span>
              <p className="text-lg font-bold text-white">{totalViewsResult.toLocaleString()}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Projected Lead Clicks</span>
              <p className="text-lg font-bold text-purple-400">+{conversionProductValue.toLocaleString()}</p>
            </div>
          </div>
        </div>
      );
    }

    if (category === "Development") {
      const standardCR = 0.025;
      const speedMultiplier = Math.max(0.18, 1.25 - (devLoadSpeed - 1.2) * 0.14);
      const activeCR = standardCR * speedMultiplier;
      const totalEstimatedConverts = Math.round(devMonthlyVisitors * activeCR);
      const totalEarnedRevenueVal = Math.round(totalEstimatedConverts * devAov);

      return (
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#F59E0B] block uppercase">
              Page Speed & Conversion Multiplier
            </span>
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              Speed Impact Forecaster
            </h4>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            {/* Load speed */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Target Page Load Time</span>
                <span className={`font-bold ${devLoadSpeed <= 1.5 ? "text-emerald-400" : devLoadSpeed <= 3.5 ? "text-yellow-400" : "text-red-400"}`}>
                  {devLoadSpeed.toFixed(1)} Seconds
                </span>
              </div>
              <input 
                type="range" 
                min="0.4" 
                max="8.0" 
                step="0.1" 
                value={devLoadSpeed}
                onChange={(e) => setDevLoadSpeed(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* Monthly visitors */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Target Monthly Traffic</span>
                <span className="text-white font-bold">{devMonthlyVisitors.toLocaleString()} Visitors</span>
              </div>
              <input 
                type="range" 
                min="2000" 
                max="200000" 
                step="2000" 
                value={devMonthlyVisitors}
                onChange={(e) => setDevMonthlyVisitors(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* AOV */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Average Transaction Size (AOV)</span>
                <span className="text-white font-bold">${devAov}</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="1000" 
                step="10" 
                value={devAov}
                onChange={(e) => setDevAov(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
          </div>

          {/* SVG representation of Speed vs Conversion coefficient */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-2">
            <span className="text-[8px] font-mono tracking-widest text-[#F5F5F5]/60 uppercase block">Conversion Loss Vs. Load Delay</span>
            <div className="h-20 w-full pt-1">
              <svg className="w-full h-full text-amber-500" viewBox="0 0 100 30" fill="none" preserveAspectRatio="none">
                <line x1="0" y1="5" x2="100" y2="5" stroke="#2a2a2a" strokeDasharray="1 3" />
                <line x1="0" y1="25" x2="100" y2="25" stroke="#2a2a2a" strokeDasharray="1 3" />
                <path d="M 0 4 Q 35 6, 70 20 T 100 28" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
                <circle 
                  cx={Math.min(98, Math.max(2, (devLoadSpeed / 8.0) * 100))} 
                  cy={Math.min(29, Math.max(1, 4 + Math.pow(devLoadSpeed / 8.0, 1.5) * 24))} 
                  r="3" 
                  fill="#FFF" 
                  stroke="#F59E0B" 
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <div className="flex items-center justify-between text-[9px] text-zinc-400 font-mono border-t border-neutral-800 pt-2 pb-0.5">
              <span>Conversion Multiplier: <strong>{speedMultiplier.toFixed(2)}x</strong></span>
              <span>Predicted Conversion CR: <strong>{activeCR.toFixed(2)}%</strong></span>
            </div>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Estimated Orders</span>
              <p className="text-lg font-bold text-white">{totalEstimatedConverts.toLocaleString()} / Mo</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Monthly Performance Gain</span>
              <p className="text-lg font-bold text-amber-400">${totalEarnedRevenueVal.toLocaleString()}</p>
            </div>
          </div>
        </div>
      );
    }

    if (category === "Branding & Creative") {
      const saturationLevel = Math.min(100, Math.round(((brandAssets * brandChannels * brandMatch) / 1000) + brandRecall));
      const equityImpactMultiplier = ((brandMatch / 100) * (brandRecall / 100) * 1.6).toFixed(2);
      const valuationCompoundPercent = Math.round((brandMatch + brandRecall) * 0.45);

      return (
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#EC4899] block uppercase">
              Brand Identity Saturation Matrix
            </span>
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              Aesthetic Core Impact
            </h4>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            {/* Active Content assets */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Total Asset Portfolio Volume</span>
                <span className="text-white font-bold">{brandAssets} Asset Packs</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="250" 
                step="5" 
                value={brandAssets}
                onChange={(e) => setBrandAssets(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
              />
            </div>

            {/* Campaign channels */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Active Ad Platforms & Formats</span>
                <span className="text-white font-bold">{brandChannels} Platforms</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="8" 
                step="1" 
                value={brandChannels}
                onChange={(e) => setBrandChannels(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
              />
            </div>

            {/* Brand Match accuracy index */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Strategic Alignment Score</span>
                <span className="text-white font-bold">{brandMatch}% Guideline Match</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="100" 
                step="1" 
                value={brandMatch}
                onChange={(e) => setBrandMatch(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
              />
            </div>

            {/* Customer Direct recall */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Audience Long-term Recall Rate</span>
                <span className="text-white font-bold">{brandRecall}% Recall</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="95" 
                step="1" 
                value={brandRecall}
                onChange={(e) => setBrandRecall(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
              />
            </div>
          </div>

          {/* Radar block layout */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-3">
            <span className="text-[8px] font-mono tracking-widest text-[#F5F5F5]/60 uppercase block">Aesthetic Saturation Radar Map</span>
            <div className="relative h-20 flex items-center justify-center pt-1">
              <div className="absolute w-16 h-16 rounded-full border border-neutral-800 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full border border-neutral-800/85" />
              </div>
              <div className="absolute top-2 w-0.5 h-16 bg-neutral-800" />
              <div className="absolute left-10 w-16 h-0.5 bg-neutral-800" />
              <div 
                className="absolute w-6 h-6 rounded-full bg-pink-500/20 border border-pink-400 animate-pulse animate-duration-1000" 
                style={{ transform: `scale(${0.35 + (brandMatch/135)})` }}
              />
              <span className="text-[12px] font-bold text-white relative z-10">{saturationLevel}% Saturation</span>
            </div>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Organic Value Boost</span>
              <p className="text-lg font-bold text-white">+{valuationCompoundPercent}%</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Brand Equity Mult.</span>
              <p className="text-lg font-bold text-pink-400">{equityImpactMultiplier}x</p>
            </div>
          </div>
        </div>
      );
    }

    if (category === "Email & Automation") {
      const monthlyRecovered = Math.round(emailSubscribers * (emailOpenRate / 100) * (emailClickRate / 100) * 1.5);
      const addedRevenueVal = monthlyRecovered * emailLeadValue;

      return (
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#10B981] block uppercase">
              Customer Retention Revenue Calculator
            </span>
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              Sequence Revenue Model
            </h4>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            {/* Subscribers */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Active Subscriber List</span>
                <span className="text-white font-bold">{emailSubscribers.toLocaleString()} Profiles</span>
              </div>
              <input 
                type="range" 
                min="1000" 
                max="100000" 
                step="1000" 
                value={emailSubscribers}
                onChange={(e) => setEmailSubscribers(Number(e.target.value))}
                className="w-full h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Newsletter open rate */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Newsletter Average Open Rate</span>
                <span className="text-white font-bold">{emailOpenRate}% Open Rate</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="65" 
                step="1" 
                value={emailOpenRate}
                onChange={(e) => setEmailOpenRate(Number(e.target.value))}
                className="w-full h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Clicking rate */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Flow Click Rate (CTR)</span>
                <span className="text-white font-bold">{emailClickRate.toFixed(1)}% CTR</span>
              </div>
              <input 
                type="range" 
                min="0.5" 
                max="15.0" 
                step="0.1" 
                value={emailClickRate}
                onChange={(e) => setEmailClickRate(Number(e.target.value))}
                className="w-full h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Lead value */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Automated Lead Value</span>
                <span className="text-white font-bold">${emailLeadValue}</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="500" 
                step="10" 
                value={emailLeadValue}
                onChange={(e) => setEmailLeadValue(Number(e.target.value))}
                className="w-full h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          </div>

          {/* Drip sequence node comparison mapping */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-2">
            <span className="text-[8px] font-mono tracking-widest text-[#F5F5F5]/60 uppercase block">Retention Sequence Node Success Map</span>
            <div className="flex items-center justify-between gap-1.5 pt-1">
              <div className="bg-neutral-800 border border-neutral-750 flex-1 p-2 rounded-xl text-center space-y-1">
                <span className="text-[7px] font-mono text-zinc-550 uppercase block">1. Cart Abandon</span>
                <p className="text-[10px] font-bold text-white">45.2% Recovery</p>
              </div>
              <div className="bg-neutral-800 border border-neutral-750 flex-1 p-2 rounded-xl text-center space-y-1">
                <span className="text-[7px] font-mono text-zinc-550 uppercase block">2. Welcome Trigg</span>
                <p className="text-[10px] font-bold text-white font-light">58.4% Open</p>
              </div>
              <div className="bg-neutral-800 border border-neutral-750 flex-1 p-2 rounded-xl text-center space-y-1">
                <span className="text-[7px] font-mono text-zinc-550 uppercase block">3. Win-back Flow</span>
                <p className="text-[10px] font-bold text-emerald-400 animate-pulse">14.2x ROAS</p>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Flow Conversions</span>
              <p className="text-lg font-bold text-white">{monthlyRecovered.toLocaleString()} / Mo</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Automated Profit</span>
              <p className="text-lg font-bold text-emerald-400">${addedRevenueVal.toLocaleString()}/Mo</p>
            </div>
          </div>
        </div>
      );
    }

    if (category === "AI & Automation") {
      const totalHumanRunningCost = aiDailyTickets * aiHandlingCost * 30;
      const totalAiRunningCost = aiDailyTickets * 0.12 * 30;
      const autonomousResolutionCount = Math.round(aiDailyTickets * (aiAutonomyRate / 100));
      const monthlySavingsAmount = Math.round((totalHumanRunningCost * (aiAutonomyRate / 100)) - totalAiRunningCost);

      return (
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#10B981] block uppercase">
              Autonomous Cost Savings Estimator
            </span>
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              AI Operational Leverage
            </h4>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            {/* Daily tickets */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Average Daily Support Stream</span>
                <span className="text-white font-bold">{aiDailyTickets} Tickets / Day</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="1500" 
                step="10" 
                value={aiDailyTickets}
                onChange={(e) => setAiDailyTickets(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Human Handling Cost */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Human Handling Cost / Ticket</span>
                <span className="text-white font-bold">${aiHandlingCost.toFixed(2)}</span>
              </div>
              <input 
                type="range" 
                min="1.50" 
                max="30.00" 
                step="0.50" 
                value={aiHandlingCost}
                onChange={(e) => setAiHandlingCost(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* AI Autonomy */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Target Agent Autonomy Rate</span>
                <span className="text-white font-bold">{aiAutonomyRate}% Autonomous</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="100" 
                step="5" 
                value={aiAutonomyRate}
                onChange={(e) => setAiAutonomyRate(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          </div>

          <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-4 space-y-3">
            <span className="text-[8px] font-mono tracking-widest text-[#F5F5F5]/60 uppercase block">Monthly Support Spending Comparison</span>
            <div className="space-y-2 pt-1 font-mono text-[9px]">
              <div className="space-y-1">
                <div className="flex justify-between text-neutral-400 text-[8.5px]">
                  <span>1. Standard Human Workforce</span>
                  <span className="text-white">${Math.round(totalHumanRunningCost).toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-neutral-850 rounded-full overflow-hidden">
                  <div className="bg-red-500/80 h-full rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[#10B981] text-[8.5px] font-semibold">
                  <span>2. Autonomous AI Deploy Savings</span>
                  <span>${Math.round(totalHumanRunningCost * (1 - aiAutonomyRate / 100) + totalAiRunningCost).toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-neutral-850 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.max(10, 100 - aiAutonomyRate)}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Autonomous Handled</span>
              <p className="text-lg font-bold text-white">{autonomousResolutionCount.toLocaleString()} / Mo</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Net Cash Saved</span>
              <p className="text-lg font-bold text-emerald-400">${monthlySavingsAmount.toLocaleString()}/Mo</p>
            </div>
          </div>
        </div>
      );
    }

    if (category === "Consulting & Strategy") {
      const efficiencyModifier = consultEfficiency / 100;
      const riskReductionRatio = 1 - consultRisk / 250;
      const valIncrease = Math.round(consultRevenue * 0.12 * (consultDuration / 6) * efficiencyModifier * riskReductionRatio);

      return (
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-bold tracking-widest text-[#6366F1] block uppercase">
              Consulting Strategic Valuation Multiplier
            </span>
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              {serviceInfo.title} Valuation Growth
            </h4>
          </div>

          <div className="space-y-4 pt-1 text-xs">
            {/* Current revenue */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Current Corporate Revenue</span>
                <span className="text-white font-bold">${consultRevenue.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="250000" 
                max="10000000" 
                step="250000" 
                value={consultRevenue}
                onChange={(e) => setConsultRevenue(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* Strategic alignment score */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Target Systemic Efficiency Goal</span>
                <span className="text-white font-bold">{consultEfficiency}% Target</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="95" 
                step="1" 
                value={consultEfficiency}
                onChange={(e) => setConsultEfficiency(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* Operating Leakage risk */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Operational Margin Leakage Rate</span>
                <span className="text-white font-bold">{consultRisk}% Leakage</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="80" 
                step="1" 
                value={consultRisk}
                onChange={(e) => setConsultRisk(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* Advisory Duration */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-neutral-400">Strategic Advisory Period</span>
                <span className="text-white font-bold">{consultDuration} Months</span>
              </div>
              <input 
                type="range" 
                min="3" 
                max="18" 
                step="1" 
                value={consultDuration}
                onChange={(e) => setConsultDuration(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 space-y-2">
            <span className="text-[8px] font-mono tracking-widest text-[#F5F5F5]/60 uppercase block">Strategic Framework Optimization Multiplier</span>
            <div className="flex items-end justify-between h-14 pt-1 font-mono text-[8.5px] text-zinc-500">
              <div className="w-1/4 space-y-1.5 text-center">
                <div className="bg-neutral-800 h-5 w-8 mx-auto rounded flex items-end overflow-hidden">
                  <div className="bg-neutral-700 h-1/3 w-full"></div>
                </div>
                <span>Uncoordinated</span>
              </div>
              <div className="w-1/4 space-y-1.5 text-center">
                <div className="bg-neutral-800 h-9 w-8 mx-auto rounded flex items-end overflow-hidden">
                  <div className="bg-[#6366F1]/35 h-[60%] w-full flex-shrink-0"></div>
                </div>
                <span>Standardized</span>
              </div>
              <div className="w-1/4 space-y-1.5 text-center">
                <div className="bg-neutral-800 h-12 w-8 mx-auto rounded flex items-end overflow-hidden border border-[#6366F1]/30">
                  <div className="bg-[#6366F1] h-full w-full"></div>
                </div>
                <span className="text-[#6366F1] font-semibold">Goal Area</span>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Asset Efficiency</span>
              <p className="text-lg font-bold text-white">{(1.5 + efficiencyModifier * 0.8).toFixed(2)}x</p>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block">Est Valuation Gain</span>
              <p className="text-lg font-bold text-indigo-400">+${valIncrease.toLocaleString()}</p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="space-y-1">
          <span className="text-[9px] font-mono font-bold tracking-widest text-[#F5F5F5] block uppercase">
            INTERACTIVE FORECAST UNIT
          </span>
          <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
            Target Acquisition Simulator
          </h4>
        </div>

        <div className="space-y-3.5 pt-2 text-xs">
          {/* Budget */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-neutral-400">Monthly Budget</span>
              <span className="text-white font-bold">${budget.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="1000" 
              max="50000" 
              step="500" 
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-white bg-neutral-800 h-1 rounded-lg outline-none cursor-pointer"
            />
          </div>

          {/* CPC */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-neutral-400">Target Click Cost (CPC)</span>
              <span className="text-white font-bold">${cpc.toFixed(2)}</span>
            </div>
            <input 
              type="range" 
              min="0.25" 
              max="6.00" 
              step="0.05" 
              value={cpc}
              onChange={(e) => setCpc(Number(e.target.value))}
              className="w-full accent-white bg-neutral-800 h-1 rounded-lg outline-none cursor-pointer"
            />
          </div>

          {/* AOV */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-neutral-400">Average Order Value (AOV)</span>
              <span className="text-white font-bold">${aov}</span>
            </div>
            <input 
              type="range" 
              min="15" 
              max="800" 
              step="5" 
              value={aov}
              onChange={(e) => setAov(Number(e.target.value))}
              className="w-full accent-white bg-neutral-800 h-1 rounded-lg outline-none cursor-pointer"
            />
          </div>
        </div>

        <div className="bg-neutral-900 rounded-2xl p-4 border border-neutral-800 grid grid-cols-2 gap-4 text-center mt-3">
          <div className="space-y-1">
            <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono">Revenue Forecast</span>
            <p className="text-lg font-bold text-white">${estRevenue.toLocaleString()}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono">ROAS Equivalent</span>
            <p className="text-lg font-bold text-emerald-400">{estROAS}x ROI</p>
          </div>
        </div>
      </div>
    );
  };

  const renderEngagementVisual = () => {
    if (!serviceInfo) return null;
    const cat = serviceInfo.category;
    const id = serviceInfo.id;
    const title = serviceInfo.title;

    // Render different designs depending on the service category!
    if (cat === "Paid Advertising") {
      let platformLabel = "SPONSORED • INSTAGRAM & FACEBOOK";
      let buttonLabel = "Learn More";
      let adCopy = `🎯 Stop scaling ad budgets blindly. Our custom tracking pipelines bypass cookie limits, keeping your acquisition costs stable while testing new high-performing formats for ${title}.`;
      let imageSrc = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80";
      let headline = `Request Scale Plan`;
      let creatorAcronym = "AD";

      if (id === "meta-ads") {
        platformLabel = "SPONSORED • INSTAGRAM & FACEBOOK";
        buttonLabel = "Learn More";
        adCopy = "🎯 Stop scaling ad budgets blindly. Our direct-response testing methodology and server-to-server custom meta pixel conversion pipelines bypass traditional cookies to unlock stable 4.8x average ROAS benchmarks on Facebook and Instagram.";
        imageSrc = getImgSrc(humanMetaAdImg);
        headline = "Request 4.8x ROAS Scale Plan";
        creatorAcronym = "CO";
      } else if (id === "google-ads") {
        platformLabel = "SPONSORED • GOOGLE SEARCH & DISPLAY";
        adCopy = "🔍 Dominate high-intent search keywords and bid smarter. Our algorithmic keyword clustering and custom negative matches prevent waste, unlocking optimal conversion rates.";
        imageSrc = "https://images.unsplash.com/photo-1542744095-29188d671207?auto=format&fit=crop&w=800&q=80";
        headline = "Claim Search Keyword Blueprint";
        creatorAcronym = "GO";
      } else if (id === "tiktok-ads") {
        platformLabel = "TIKTOK SPONSORED • DEPLOY COHORT";
        adCopy = "🤳 UGC is the absolute king on TikTok. We source and edit highly authentic native content creators, driving record-breaking CTRs with organic-styled hooks.";
        imageSrc = "https://images.unsplash.com/photo-1522337360788-8b13dee7a377?auto=format&fit=crop&w=800&q=80";
        headline = "Get Creator Setup Plan";
        creatorAcronym = "TT";
      } else if (id === "youtube-ads") {
        platformLabel = "YOUTUBE IN-STREAM • OPTIMIZED FEED";
        adCopy = "📺 Turn skippable viewers into permanent high-intent buyers. Our video pacing, customized scripts, and high contrast visual overlays lower average CPLs by 44%.";
        imageSrc = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80";
        headline = "Schedule Video Script Consultation";
        creatorAcronym = "YT";
      } else if (id === "snapchat-ads") {
        platformLabel = "SNAPCHAT SPONSORED • AR LENS ACTIVE";
        adCopy = "⚡ Leverage highly engaged younger buying cohorts. Our tailored short-form creative and native-feeling story placements scale purchase volume effortlessly.";
        imageSrc = "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80";
        headline = "Claim Young Cohort Strategy";
        creatorAcronym = "SC";
      } else if (id === "pinterest-ads") {
        platformLabel = "PINTEREST SPONSORED • WISHLIST TRAFFIC";
        adCopy = "📌 Reach ready-to-buy planners during their key seasonal decisions. Perfect for premium ecommerce, home goods, and bespoke custom lifestyle brands.";
        imageSrc = "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80";
        headline = "Design High Intent Board Setup";
        creatorAcronym = "PI";
      } else if (id === "linkedin-ads") {
        platformLabel = "LINKEDIN SPONSORED • EXECUTIVE DIRECT FEED";
        adCopy = "💼 Reach high-tier B2B decision makers straight inside their professional networks. Our targeted account lists consistently yield over 7.5% demo booking rates.";
        imageSrc = "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80";
        headline = "Initiate VIP Account Strategy";
        creatorAcronym = "LN";
      } else {
        platformLabel = "SPONSORED • REACTIONAL RETARGETING NETWORK";
        adCopy = "🔄 Recover high-intent searchers and cart-abandoners instantly before they lose interest. Our warm-audience sequence structures yield phenomenal custom ROAS margins.";
        imageSrc = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80";
        headline = "Bypass Abandonment Leaks";
        creatorAcronym = "RT";
      }

      return (
        <div className="bg-neutral-50 rounded-2xl p-6 border border-zinc-150 space-y-4">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.14em] font-bold text-zinc-400 uppercase block">
            FEATURED ENGAGEMENT VISUAL
          </span>
          <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-lg max-w-md mx-auto">
            {/* Social Header */}
            <div className="p-4 flex items-center space-x-3 border-b border-zinc-100">
              <div className="w-10 h-10 rounded-full bg-neutral-950 flex items-center justify-center text-white text-xs font-bold font-sans">
                {creatorAcronym}
              </div>
              <div>
                <div className="font-bold text-xs text-neutral-900">Compose Scale Labs</div>
                <div className="text-[9px] text-zinc-500 font-mono tracking-wider">{platformLabel}</div>
              </div>
            </div>
            
            {/* Ad Body Text */}
            <div className="px-4 py-3 text-xs text-zinc-700 leading-relaxed font-normal">
              {adCopy}
            </div>
            
            {/* Creative Image */}
            <div className="aspect-[1.91/1] bg-zinc-100 relative overflow-hidden">
              <img 
                src={imageSrc} 
                alt={`Featured Creative for ${title}`} 
                className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Link Banner CTA */}
            <div className="p-4 bg-zinc-50 flex items-center justify-between border-t border-zinc-100">
              <div>
                <span className="text-[9px] text-zinc-400 font-mono tracking-wider block">COMPOSE.DEPLOY</span>
                <p className="text-xs font-bold text-neutral-900 leading-tight">{headline}</p>
              </div>
              <button 
                type="button"
                onClick={onOpenContact}
                className="bg-neutral-900 hover:bg-black text-white px-4 py-2 rounded-xl text-[10px] font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                {buttonLabel}
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (cat === "SEO & Local") {
      return (
        <div className="bg-neutral-50 rounded-2xl p-6 border border-zinc-150 space-y-4">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.14em] font-bold text-zinc-400 uppercase block">
            FEATURED ENGAGEMENT VISUAL
          </span>
          <div className="bg-white border border-zinc-200 rounded-3xl p-5 shadow-lg max-w-sm mx-auto space-y-4">
            {/* Google Search Mock Viewport */}
            <div className="flex items-center space-x-2 border border-zinc-200 rounded-full px-3 py-1.5 bg-zinc-50">
              <span className="text-neutral-900 font-bold text-xs font-sans tracking-tight">Google</span>
              <div className="h-3 w-px bg-zinc-300"></div>
              <span className="text-zinc-650 text-[10px] sm:text-xs truncate font-mono tracking-tight font-light">{title} near me</span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center space-x-1 text-[10px] text-zinc-400 tracking-tight font-mono">
                <span>https://compose-scale.agency</span>
                <span>›</span>
                <span>{id}</span>
              </div>
              <h4 className="text-blue-600 hover:underline cursor-pointer font-bold text-sm leading-tight transition-colors">
                🥇 CO SCALE LABS | Ultimate {title} Solutions
              </h4>
              
              {/* Review Stars */}
              <div className="flex items-center space-x-1.5 text-[10px] text-amber-500 font-medium">
                <span>★★★★★</span>
                <span className="text-zinc-650 font-mono">4.9 (184 Reviews) · $ · Page 1 Authority</span>
              </div>

              <p className="text-zinc-650 text-xs leading-relaxed pt-1.5 font-light">
                We bypassed old algorithms to push organically straight to the absolute top of search results. Our customized crawl parameters secure sustainable compounding traffic that beats competitors without burning daily ad money.
              </p>
            </div>

            <button 
              type="button"
              onClick={onOpenContact}
              className="w-full bg-neutral-900 hover:bg-black text-white py-2.5 rounded-xl text-[10px] font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer text-center"
            >
              Claim Page 1 Position Now
            </button>
          </div>
        </div>
      );
    }

    if (cat === "Social Media") {
      return (
        <div className="bg-neutral-50 rounded-2xl p-6 border border-zinc-150 space-y-4">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.14em] font-bold text-zinc-400 uppercase block">
            FEATURED ENGAGEMENT VISUAL
          </span>
          <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-lg max-w-sm mx-auto">
            {/* Content Profile Header */}
            <div className="p-4 flex items-center justify-between border-b border-zinc-100">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-neutral-900 text-white font-bold text-[10px] flex items-center justify-center">
                  SM
                </div>
                <div>
                  <div className="font-bold text-xs text-neutral-900">Compose Creator Collective</div>
                  <div className="text-[8px] text-zinc-400 font-mono">ORGANIC REELS • CURATED STREAM</div>
                </div>
              </div>
              <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full text-[8px] font-mono font-bold tracking-wider">VIRAL FEED</span>
            </div>

            <div className="aspect-[4/5] bg-zinc-150 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" 
                alt="Social Engagement UGC Lifestyle Story" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Floating metrics inside content crop */}
              <div className="absolute bottom-3 left-3 bg-neutral-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-white space-y-1">
                <span className="text-[8px] text-zinc-300 font-mono uppercase tracking-wider block">Real-time interaction matrix</span>
                <p className="font-bold text-xs font-sans">🔥 14.8k Active Direct Checkouts</p>
              </div>
            </div>

            {/* Engagement stats footer mock */}
            <div className="p-4 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between">
              <div className="flex space-x-3 text-[10px] text-zinc-500 font-mono">
                <span>❤️ 1,842</span>
                <span>💬 98</span>
                <span>↗️ 412</span>
              </div>
              <button 
                type="button"
                onClick={onOpenContact}
                className="bg-neutral-900 hover:bg-black text-[9px] font-bold tracking-wider uppercase text-white px-3.5 py-1.5 rounded-lg cursor-pointer transition-colors"
              >
                Consult Creators
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (cat === "Development") {
      return (
        <div className="bg-neutral-50 rounded-2xl p-6 border border-zinc-150 space-y-4">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.14em] font-bold text-zinc-400 uppercase block">
            FEATURED ENGAGEMENT VISUAL
          </span>
          <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden shadow-lg max-w-md mx-auto">
            {/* Header OS circles */}
            <div className="bg-zinc-100 px-4 py-2 flex items-center justify-between border-b border-zinc-200">
              <div className="flex space-x-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
              </div>
              <div className="bg-zinc-200 rounded-md px-4 py-0.5 text-[9px] text-zinc-500 font-light font-mono truncate max-w-xs">
                🔒 compose-scale.agency/live-preview
              </div>
              <div className="w-6"></div>
            </div>

            <div className="p-4 space-y-4 bg-white">
              <div className="aspect-[16/9] bg-zinc-50 rounded-xl overflow-hidden border border-zinc-150 relative">
                <img 
                  src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80" 
                  alt="Production Interface Layout Preview" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-[8px] text-neutral-400 uppercase font-mono tracking-widest block">PIPELINE UPTIME STATUS</span>
                  <p className="text-xs font-bold text-neutral-900 font-sans tracking-tight">Active production build with 99.98% runtime index</p>
                </div>
                <button 
                  type="button"
                  onClick={onOpenContact}
                  className="bg-neutral-900 hover:bg-black text-[10px] font-bold tracking-wider uppercase text-white px-4 py-2 rounded-xl cursor-pointer transition-colors shrink-0"
                >
                  Inspect Setup
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (cat === "Branding & Creative") {
      return (
        <div className="bg-neutral-50 rounded-2xl p-6 border border-zinc-150 space-y-4">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.14em] font-bold text-zinc-400 uppercase block">
            FEATURED ENGAGEMENT VISUAL
          </span>
          <div className="bg-white border border-zinc-200 rounded-3xl p-5 shadow-lg max-w-sm mx-auto space-y-4">
            <div className="flex items-center justify-between text-[9px] text-zinc-400 font-mono border-b border-zinc-100 pb-2">
              <span>FILE: COMPOSE_BRAND_SYSTEM_V3.AI</span>
              <span>FORMAT: VECTOR SCALE</span>
            </div>

            {/* Color Palletes Grid */}
            <div className="grid grid-cols-4 gap-2 pt-1">
              <div className="space-y-1">
                <div className="h-10 rounded-lg bg-neutral-950 border border-neutral-800"></div>
                <span className="text-[8px] font-mono text-zinc-500 text-center block">#0B0B0C</span>
              </div>
              <div className="space-y-1">
                <div className="h-10 rounded-lg bg-emerald-500"></div>
                <span className="text-[8px] font-mono text-zinc-500 text-center block">#10B981</span>
              </div>
              <div className="space-y-1">
                <div className="h-10 rounded-lg bg-zinc-100 border border-zinc-200"></div>
                <span className="text-[8px] font-mono text-zinc-500 text-center block">#F4F4F5</span>
              </div>
              <div className="space-y-1">
                <div className="h-10 rounded-lg bg-violet-600"></div>
                <span className="text-[8px] font-mono text-zinc-500 text-center block">#7C3AED</span>
              </div>
            </div>

            <div className="aspect-[1.91/1] bg-zinc-50 rounded-xl overflow-hidden border border-zinc-150">
              <img 
                src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80" 
                alt="Creative Brand Sketch Presentation Canvas" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="text-zinc-650 text-xs leading-relaxed font-light">
              We translate abstract corporate visions into pristine modern identity grids, giving your service high human trust indicators that boost customer retention.
            </p>

            <button 
              type="button"
              onClick={onOpenContact}
              className="w-full bg-neutral-900 hover:bg-black text-[10px] font-bold tracking-wider uppercase text-white py-2.5 rounded-xl text-center cursor-pointer transition-colors"
            >
              Initiate Brand Sprint
            </button>
          </div>
        </div>
      );
    }

    if (cat === "Email & Automation") {
      return (
        <div className="bg-neutral-50 rounded-2xl p-6 border border-zinc-150 space-y-4">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.14em] font-bold text-zinc-400 uppercase block">
            FEATURED ENGAGEMENT VISUAL
          </span>
          <div className="bg-white border border-zinc-200 rounded-3xl p-5 shadow-lg max-w-sm mx-auto space-y-3.5">
            <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-150 text-[11px] font-sans space-y-2">
              <div className="text-neutral-400 font-mono text-[9px] border-b border-zinc-100 pb-1.5 space-y-0.5">
                <div><strong className="text-neutral-900 font-medium">From:</strong> Compose Labs Automation &lt;delivery@compose-scale.com&gt;</div>
                <div><strong className="text-neutral-900 font-medium">To:</strong> High Ticket Enterprise Lead</div>
                <div><strong className="text-neutral-900 font-medium">Subject:</strong> ⚡ Automatic Integration Setup Priority Status</div>
              </div>
              <div className="text-neutral-800 leading-relaxed font-light">
                We detected a customer checkout cart was abandoned 7 minutes ago. This transactional email sequence has been triggered automatically on autopilot, with customer data securely parsed straight onto your centralized CRM dashboard.
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-3 text-center space-y-0.5">
              <span className="text-[9px] font-mono text-emerald-700 uppercase tracking-wider font-bold block">ENGAGEMENT SUCCESS</span>
              <p className="text-xs font-bold text-neutral-900">Abandoned cart fully recovered inside 18 minutes</p>
            </div>

            <button 
              type="button"
              onClick={onOpenContact}
              className="w-full bg-neutral-900 hover:bg-black text-[10px] font-bold tracking-wider uppercase text-white py-2.5 rounded-xl text-center cursor-pointer transition-colors"
            >
              Launch Automation Sequences
            </button>
          </div>
        </div>
      );
    }

    if (cat === "AI & Automation") {
      return (
        <div className="bg-neutral-50 rounded-2xl p-6 border border-zinc-150 space-y-4">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.14em] font-bold text-zinc-400 uppercase block">
            FEATURED ENGAGEMENT VISUAL
          </span>
          <div className="bg-white border border-zinc-200 rounded-3xl p-5 shadow-lg max-w-sm mx-auto space-y-3.5">
            <div className="flex items-center space-x-2 border-b border-zinc-100 pb-2.5">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-mono text-neutral-900 font-bold tracking-wider">COMPOSE BOT ORCHESTRATOR NODE 01</span>
            </div>

            <div className="space-y-3 font-sans text-xs">
              {/* User Bubble */}
              <div className="flex flex-col items-end space-y-1">
                <span className="text-[8px] font-mono uppercase text-zinc-400 pr-1">Client User</span>
                <div className="bg-zinc-100 text-neutral-800 px-4 py-2.5 rounded-2xl rounded-tr-none max-w-[85%] leading-relaxed font-light">
                  How do we prevent AI model hallucination cycles from corrupting client database queries?
                </div>
              </div>

              {/* AI Bubble */}
              <div className="flex flex-col items-start space-y-1">
                <span className="text-[8px] font-mono uppercase text-emerald-600 pl-1">Bespoke Agent</span>
                <div className="bg-neutral-950 text-white px-4 py-2.5 rounded-2xl rounded-tl-none max-w-[85%] leading-relaxed font-light border border-neutral-800">
                  We configure real-time strict schema parsing layers. Any output must compile perfectly against verified JSON structures before execution, bypassing raw loops entirely.
                </div>
              </div>
            </div>

            <button 
              type="button"
              onClick={onOpenContact}
              className="w-full bg-neutral-900 hover:bg-black text-[10px] font-bold tracking-wider uppercase text-white py-2.5 rounded-xl text-center cursor-pointer transition-colors block"
            >
              Configure Intelligent Agent
            </button>
          </div>
        </div>
      );
    }

    // Consulting & Strategy Default / Fallback
    return (
      <div className="bg-neutral-50 rounded-2xl p-6 border border-zinc-150 space-y-4">
        <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.14em] font-bold text-zinc-400 uppercase block">
          FEATURED ENGAGEMENT VISUAL
        </span>
        <div className="bg-white border border-zinc-200 rounded-3xl p-5 shadow-lg max-w-sm mx-auto space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">Growth Strategic Board</span>
            <span className="bg-emerald-50 text-emerald-700 text-[8px] font-mono font-bold px-2 py-0.5 rounded-full">PLANNING ACTIVE</span>
          </div>

          <div className="space-y-2 mt-1">
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-[10px] font-mono py-0.5 px-2 bg-neutral-950 text-white rounded-md">PHASE 1</span>
              <span className="text-zinc-800 font-medium font-sans">Diagnostic Vulnerability Audit</span>
              <span className="text-[10px] text-emerald-500 ml-auto">COMPLETE 🟢</span>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-[10px] font-mono py-0.5 px-2 bg-neutral-950 text-white rounded-md">PHASE 2</span>
              <span className="text-zinc-800 font-medium font-sans">Competitor Deficit Identification</span>
              <span className="text-[10px] text-zinc-400 ml-auto">RUNNING ⚡</span>
            </div>
          </div>

          <div className="aspect-[1.91/1] bg-zinc-50 rounded-xl overflow-hidden border border-zinc-150">
            <img 
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" 
              alt="Strategic Executive Dashboard Planning workspace" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <p className="text-zinc-650 text-xs leading-relaxed font-light">
            We identify key areas in ad spending and website funnel processes where your direct competitors are leaking cash, positioning your offers precisely where conversion intent is highest.
          </p>

          <button 
            type="button"
            onClick={onOpenContact}
            className="w-full bg-neutral-900 hover:bg-black text-[10px] font-bold tracking-wider uppercase text-white py-2.5 rounded-xl text-center cursor-pointer transition-colors"
          >
            Acquire Strategic Blueprint
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="pt-28 pb-24 bg-white text-zinc-950 font-sans min-h-screen">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12">
        
        {/* Back navigational button */}
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center space-x-2 bg-zinc-50 hover:bg-zinc-100 text-zinc-900 font-sans font-bold tracking-wider text-xs px-5 py-3 rounded-full cursor-pointer transition-all border border-zinc-200 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Dynamic Service details layout */}
        {isService && serviceInfo && (
          <div className="space-y-14">
            
            {/* Header info */}
            <div className="space-y-4">
              <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] font-bold text-zinc-400 uppercase bg-zinc-50 border border-zinc-200 px-3.5 py-1.5 rounded-full inline-block">
                SERVICES ▸ {serviceInfo.category}
              </span>
              
              <h1 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-neutral-900 leading-none">
                {serviceInfo.title}
              </h1>
              
              <p className="text-zinc-500 text-lg sm:text-xl font-sans font-light leading-relaxed max-w-4xl pt-2">
                {serviceInfo.tagline}
              </p>
            </div>

            {/* Premium service portal hero image banner */}
            <div className="relative aspect-[21/9] w-full rounded-3xl overflow-hidden border border-zinc-150 shadow-md">
              <img 
                src={serviceInfo.id === "meta-ads" ? getImgSrc(metaDashboardImg) : serviceInfo.imageUrl} 
                alt={serviceInfo.title} 
                className="w-full h-full object-cover filter brightness-[0.94] contrast-[1.02]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent flex items-end p-6">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-zinc-300 uppercase tracking-[0.15em] block">Compose Deploy Platform 2026</span>
                  <p className="text-white text-base font-bold tracking-tight">{serviceInfo.title} Deployment Dashboard</p>
                </div>
              </div>
            </div>

            {/* Core details Split layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
              
              {/* Left strategic values & facts */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3">
                  <h3 className="text-neutral-900 font-sans font-bold text-xs tracking-wider uppercase">
                    Service Overview
                  </h3>
                  <p className="text-zinc-650 text-sm leading-relaxed font-light">
                    {serviceInfo.description}
                  </p>
                </div>

                {renderEngagementVisual()}

                {/* Scope deliverables checklist */}
                <div className="space-y-4">
                  <h3 className="text-neutral-900 font-sans font-bold text-xs tracking-wider uppercase">
                    High Fidelity Deliverables Included
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {serviceInfo.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2.5 bg-zinc-50 border border-zinc-150 p-4 rounded-2xl shadow-sm">
                        <CheckCircle2 className="w-5 h-5 text-neutral-950 shrink-0" />
                        <span className="text-zinc-800 font-sans text-xs sm:text-[13px] font-medium font-light">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Conversion benchmark callout box */}
                <div className="bg-neutral-50 rounded-2xl p-6.5 border border-zinc-150 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4.5 h-4.5 text-zinc-500" />
                    <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                      Compose Conversion Benchmark Guarantee
                    </span>
                  </div>
                  <p className="text-zinc-800 font-sans text-sm font-semibold">
                    Target conversion action rate of <span className="underline decoration-indigo-400 decoration-2">{serviceInfo.conversionBenchmark}</span> estimated on your custom optimization profile.
                  </p>
                </div>

              </div>

              {/* Right Statistics & interactive ROI model calculator */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* 3 Large KPI Scoreboxes */}
                <div className="bg-zinc-50 border border-zinc-150 p-6 rounded-3xl space-y-4">
                  <span className="text-[10px] font-sans font-bold tracking-widest text-neutral-400 block uppercase">
                    CALIBRATED KPI METRICS
                  </span>
                  
                  <div className="grid grid-cols-1 gap-4 divide-y divide-zinc-200">
                    {serviceInfo.metrics.map((metric, idx) => (
                      <div key={idx} className={`pt-3 ${idx === 0 ? "pt-0" : ""}`}>
                        <span className="text-3xl font-bold font-sans text-neutral-950 block tracking-tight">
                          {metric.value}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Real-time interactive Dynamic Service Simulator Widget & Calculations */}
                <div className="bg-neutral-950 text-white rounded-3xl p-6 shadow-xl border border-neutral-800 space-y-4">
                  {renderInteractiveCalculatorAndCharts()}

                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="w-full bg-[#F5F5F5] hover:bg-white text-[#080808] text-xs font-sans font-bold uppercase tracking-widest py-3.5 rounded-xl cursor-pointer select-none transition-all text-center mt-2 flex items-center justify-center space-x-1.5"
                  >
                    <span>Request Campaign Blueprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                </div>

              </div>

            </div>

            {/* INJECT INTERACTIVE MEDIA & WALKTHROUGH */}
            <div className="pt-6 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-150 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">Video Guide & Walkthrough</span>
                  <h3 className="text-2xl font-extrabold text-neutral-900 tracking-tight">On-Demand Campaign Walkthrough</h3>
                </div>
                <p className="text-xs text-zinc-500 max-w-sm pt-1 md:pt-0 text-left">
                  Hear our direct tactical approach for scaling {serviceInfo.title} budget frames. Direct recording from strategic syncs.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                {/* Simulated Player Card */}
                <div className="lg:col-span-7 bg-[#0c0c0c] border border-neutral-800 rounded-3xl p-5 shadow-2xl relative overflow-hidden text-neutral-200">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-[10px] font-mono tracking-wide uppercase text-zinc-400">ACTIVE PLAYBACK PREVIEW</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-[10px] font-mono text-zinc-500">
                      {/* Interactive click toggle for the AI Voice Narrator Live Check */}
                      <button
                        type="button"
                        onClick={handleMuteToggle}
                        className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg border cursor-pointer select-none font-bold uppercase tracking-wider text-[8.5px] transition-all duration-300 ${
                          isVideoMuted
                            ? "bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20"
                            : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 animate-pulse"
                        }`}
                        title="Click to toggle voice narrator sync"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>AI VOICE: {isVideoMuted ? "OFF" : "ON (LIVE CHECK)"}</span>
                      </button>
                      <span>{serviceInfo.videoWalkthrough.views}</span>
                    </div>
                  </div>

                  {/* Video Screen Content with custom workflows and relatable premium background loops */}
                  <div 
                    onClick={handlePlayToggle}
                    className="bg-neutral-950 aspect-[16/9] rounded-2xl border border-neutral-900 flex flex-col items-center justify-center relative overflow-hidden group/screen cursor-pointer select-none transition-shadow hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]"
                  >
                    {/* Real HTML5 category-specific video element */}
                    {serviceInfo.videoUrl && !isBuffering && (
                      <video
                        ref={videoRef}
                        src={serviceInfo.videoUrl}
                        loop
                        playsInline
                        muted={isVideoMuted}
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-750 filter brightness-[0.45] saturate-[1.10]"
                        style={{ opacity: isVideoPlaying ? 0.65 : 0.35 }}
                      />
                    )}

                    {/* Dark gradient vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-950/40 pointer-events-none z-10" />
                    
                    {/* Visual buffering loader state overlay */}
                    {isBuffering ? (
                      <div className="absolute inset-0 bg-[#070707] flex flex-col items-center justify-center space-y-3 z-30 pointer-events-none">
                        <div className="relative w-12 h-12 flex items-center justify-center">
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            className="absolute w-12 h-12 rounded-full border-2 border-emerald-500/20 border-t-emerald-400 border-r-emerald-400"
                          />
                          <Volume2 className="w-5 h-5 text-emerald-400 animate-pulse" />
                        </div>
                        <div className="text-center space-y-1">
                          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-bold animate-pulse">DNA SYSTEM STREAM BUFFERING...</span>
                          <span className="text-[9px] text-zinc-500 block">Deploying premium voice speech walkthrough briefing...</span>
                        </div>
                      </div>
                    ) : null}

                    {/* Visual waves representing presentation sound if playing and not buffering */}
                    {isVideoPlaying && !isBuffering ? (
                      <div className="absolute inset-x-0 bottom-0 top-12 flex flex-col items-center justify-center space-y-4 pointer-events-none z-10">
                        <div className="flex items-center justify-center space-x-1.5 h-16 px-4">
                          {[...Array(24)].map((_, i) => (
                            <motion.div 
                              key={i}
                              animate={{ 
                                scaleY: [1, Math.random() * 3.6 + 1.2, 1],
                                backgroundColor: i % 2 === 0 ? "#10b981" : "#3b82f6"
                              }}
                              transition={{ 
                                duration: 0.5 + (i * 0.045), 
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                              className="w-1.5 h-4 bg-emerald-500 rounded-full"
                            />
                          ))}
                        </div>
                        <div className="text-center space-y-1 z-10">
                          <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block font-bold animate-pulse">STREAMING TACTICAL AUDIO & VIDEO</span>
                          <span className="text-[10px] font-mono text-zinc-300">Subject: {serviceInfo.videoWalkthrough.topics[videoPlaySecs % serviceInfo.videoWalkthrough.topics.length]}</span>
                          <span className="text-[9px] text-zinc-400 block max-w-xs mx-auto">Click anywhere to pause. AI Voice narrator matches current nodes.</span>
                        </div>
                      </div>
                    ) : (
                      !isBuffering && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20 bg-neutral-950/60 transition-colors group-hover/screen:bg-neutral-950/45">
                          <button 
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePlayToggle();
                            }}
                            className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl cursor-pointer hover:bg-emerald-400 hover:text-black transition-all hover:scale-105 active:scale-95 duration-200 z-10"
                          >
                            <Play className="w-6 h-6 fill-current ml-1" />
                          </button>
                          <p className="text-xs font-mono uppercase tracking-widest text-[#f5f5f5] mt-4 font-bold group-hover/screen:text-emerald-400 transition-colors">PLAY BRIEFING VIDEO</p>
                          <p className="text-[10px] text-emerald-400 mt-1">Articulating walk-through text utilizing AI Voice synthesizer</p>
                          <p className="text-[9px] text-zinc-400 mt-0.5">{serviceInfo.videoWalkthrough.duration} detailed spoken brief</p>
                        </div>
                      )
                    )}

                    {/* Gradient overlay for active player widgets */}
                    <div 
                      onClick={(e) => e.stopPropagation()} 
                      className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-neutral-950/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-neutral-800 text-[10px] font-mono z-25"
                    >
                      
                      <div className="flex items-center space-x-3">
                        <button 
                          type="button"
                          onClick={handlePlayToggle}
                          className="hover:text-emerald-400 transition-colors cursor-pointer text-zinc-300"
                        >
                          {isVideoPlaying && !isBuffering ? <Pause className="w-4 h-4 fill-current text-white" /> : <Play className="w-4 h-4 fill-current text-zinc-400" />}
                        </button>
                        
                        <div className="text-zinc-300">
                          <span>{formatPlayTime(videoPlaySecs)}</span>
                          <span className="text-zinc-600"> / {formatPlayTime(totalDurationSecs)}</span>
                        </div>
                      </div>

                      {/* Video Seek slider representation */}
                      <div className="flex-1 mx-4 bg-zinc-800 h-1 rounded-full relative overflow-hidden">
                        <div 
                          className="bg-emerald-500 h-full absolute left-0 top-0 transition-all duration-300"
                          style={{ width: `${(videoPlaySecs / Math.max(1, totalDurationSecs)) * 100}%` }}
                        />
                      </div>

                      <div className="flex items-center space-x-3 text-zinc-300">
                        <button 
                          type="button"
                          onClick={handleMuteToggle}
                          className="hover:text-emerald-400 cursor-pointer transition-colors"
                        >
                          <Volume2 className={`w-4 h-4 ${isVideoMuted ? "text-red-400" : "text-emerald-400 animate-pulse"}`} />
                        </button>
                        <span className="hidden sm:inline uppercase text-zinc-500 text-[8px] tracking-wider bg-neutral-900 px-1.5 py-0.5 rounded border border-neutral-800">1080P HD</span>
                      </div>

                    </div>

                  </div>

                </div>

                {/* Topics discussed side-list card */}
                <div className="lg:col-span-5 bg-zinc-50 border border-zinc-250 p-6 rounded-3xl space-y-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-400 block uppercase text-left">CORE SUBJECT TRACKS</span>
                    <h4 className="text-sm font-sans font-extrabold text-neutral-900 uppercase tracking-wide text-left">Included inside Walkthrough Video</h4>
                  </div>

                  <div className="space-y-3.5">
                    {serviceInfo.videoWalkthrough.topics.map((topic, index) => (
                      <div key={index} className="flex gap-3 bg-white p-4 rounded-2xl border border-zinc-200/60 shadow-sm hover:border-zinc-300 transition-all">
                        <span className="text-xs font-mono font-bold bg-neutral-950 text-white w-5 h-5 rounded-full flex items-center justify-center shrink-0">
                          {index + 1}
                        </span>
                        <div className="space-y-1 text-left">
                          <p className="text-xs sm:text-[13px] font-sans font-semibold text-neutral-900 leading-snug">{topic}</p>
                          <span className="text-[9px] text-zinc-400 font-mono uppercase tracking-widest">Time Mark {(index * 2) + 1}:{(index * 15) + 10}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button 
                      type="button"
                      onClick={onOpenContact}
                      className="w-full bg-[#080808] hover:bg-[#1c1c1c] text-white text-[11px] font-sans font-bold uppercase tracking-widest py-3.5 rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>Unlock entire team strategy vault</span>
                      <Lock className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* CHRONOLOGICAL AGENCY DEPLOYMENT TIMELINE */}
            <div className="pt-8 space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-[0.2em] bg-zinc-50 border border-zinc-200 px-3 py-1 rounded-full inline-block">
                  DEPLOYMENT FRAMEWORK
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                  Our Step-by-Step {serviceInfo.title} Process
                </h3>
                <p className="text-zinc-500 font-light text-xs sm:text-sm leading-relaxed">
                  How we coordinate launch sequences from sandbox setup to vertical volume scaling.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                {serviceInfo.workflowSteps.map((wf, idx) => (
                  <div key={idx} className="bg-white border border-zinc-200 hover:border-black p-5.5 rounded-3xl text-left space-y-4 hover:shadow-md transition-all group relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold font-mono text-zinc-200 group-hover:text-neutral-950 transition-colors">
                        {wf.step}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 group-hover:bg-emerald-500 transition-colors" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-neutral-900 text-xs sm:text-sm tracking-tight uppercase leading-snug">
                        {wf.title}
                      </h4>
                      <p className="text-zinc-650 text-[11.5px] font-light leading-relaxed">
                        {wf.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* GROW BRIEF CHRONOLOGY CASE STUDY SNAPSHOT */}
            <div className="pt-8">
              <div className="bg-[#0c0c0c] text-white rounded-3xl p-6 sm:p-10 border border-neutral-800 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
                
                <div className="relative z-10 space-y-6">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
                    <div className="space-y-1.5 text-left">
                      <span className="text-[10px] font-mono tracking-widest text-emerald-400 block uppercase font-bold">VERIFIED STUDY CHRONICLE</span>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{serviceInfo.caseStudyBrief.clientName}</h3>
                    </div>
                    
                    <div className="bg-[#151515] border border-neutral-800 px-5 py-3 rounded-2xl shrink-0 text-center">
                      <span className="text-2xl sm:text-3xl font-black text-emerald-400 block tracking-tighter">{serviceInfo.caseStudyBrief.metric}</span>
                      <span className="text-[8.5px] font-mono text-neutral-400 uppercase tracking-widest">Growth Metric Multiplier</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Initial Business State</span>
                        <p className="text-xs sm:text-[13px] text-zinc-400 font-light leading-relaxed">{serviceInfo.caseStudyBrief.initialState}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Core Execution Strategy</span>
                        <p className="text-xs sm:text-[13px] text-zinc-400 font-light leading-relaxed">{serviceInfo.caseStudyBrief.methodology}</p>
                      </div>
                    </div>

                    <div className="bg-[#111111] p-5 rounded-2xl border border-neutral-850 flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest flex items-center space-x-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Final Validated Outcome</span>
                        </span>
                        <p className="text-xs sm:text-[13px] text-zinc-300 font-medium leading-relaxed italic">
                          "{serviceInfo.caseStudyBrief.finalOutcome}"
                        </p>
                      </div>

                      <button 
                        type="button"
                        onClick={onOpenContact}
                        className="w-full bg-white text-black font-sans text-xs uppercase tracking-widest font-extrabold py-3.5 rounded-xl hover:bg-neutral-100 transition-colors mt-6 text-center shadow-lg cursor-pointer"
                      >
                        Request equivalent framework roadmap
                      </button>
                    </div>

                  </div>

                </div>
              </div>
            </div>

            {/* TRANSPARENT RETAINERS & SCALING PLANS */}
            <div className="pt-8 space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-[0.2em] bg-zinc-50 border border-zinc-200 px-3 py-1 rounded-full inline-block">
                  TRANSPARENT VALUE
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-tight">
                  Flexible scaling retainer options
                </h3>
                <p className="text-zinc-500 font-light text-xs sm:text-sm leading-relaxed">
                  Pricing designed to match your budget scope. No long commitments.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                {serviceInfo.pricingOptions.map((plan, pIdx) => (
                  <div key={pIdx} className="bg-white border border-zinc-200 hover:border-black p-6 sm:p-8 rounded-3xl text-left flex flex-col justify-between space-y-6 hover:shadow-xl transition-all relative">
                    {pIdx === 0 && (
                      <span className="absolute top-4 right-4 text-[9px] font-mono font-bold bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        ENTRY ACCELERATOR
                      </span>
                    )}
                    {pIdx === 1 && (
                      <span className="absolute top-4 right-4 text-[9px] font-mono font-bold bg-zinc-50 text-neutral-950 border border-zinc-250 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        POPULAR PARTNER
                      </span>
                    )}

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono tracking-widest text-[#F5F5F5] block uppercase font-bold bg-[#0c0c0c] text-white px-3 py-1 rounded-md max-w-max">
                          {plan.name}
                        </span>
                        <p className="text-[10.5px] text-zinc-400 font-sans italic pt-1">{plan.suitability}</p>
                      </div>

                      <div className="py-2 flex items-baseline space-x-1 border-b border-zinc-100 pb-4">
                        <span className="text-2xl sm:text-3xl font-extrabold text-[#080808] tracking-tight">{plan.price}</span>
                        <span className="text-xs text-zinc-400 font-mono uppercase tracking-wider"> / {plan.basis}</span>
                      </div>

                      <div className="space-y-2 pt-2">
                        <span className="text-[9.5px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">Standard features included:</span>
                        <ul className="space-y-2.5">
                          {plan.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start space-x-2 text-xs sm:text-[13px] text-zinc-650 leading-snug font-light">
                              <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button 
                      type="button"
                      onClick={onOpenContact}
                      className={`w-full text-xs font-sans font-bold uppercase tracking-widest py-4 rounded-xl text-center cursor-pointer transition-colors ${
                        pIdx === 1 
                          ? "bg-zinc-950 text-white hover:bg-[#151515]" 
                          : "bg-zinc-50 text-zinc-900 border border-zinc-250 hover:bg-zinc-100"
                      }`}
                    >
                      Establish {plan.name} Setup
                    </button>

                  </div>
                ))}
              </div>
            </div>

            {/* SPECIALIZED MODULAR ADD-ON SERVICES */}
            <div className="pt-8 space-y-6">
              <div className="border-b border-zinc-150 pb-3 text-left">
                <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-400 block uppercase">MODULAR SPECIALIZATION SPECIALS</span>
                <h4 className="text-lg font-sans font-extrabold text-neutral-900 uppercase tracking-wider">Configure Specialized Micro Add-ons</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {serviceInfo.addonServices.map((addon, aIdx) => (
                  <div key={aIdx} className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4.5 flex items-center justify-between gap-4 text-left shadow-sm hover:border-zinc-450 transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        <h5 className="font-bold text-neutral-900 text-xs sm:text-sm tracking-tight">{addon.title}</h5>
                      </div>
                      <p className="text-zinc-500 text-[11.5px] leading-relaxed max-w-sm font-light">{addon.description}</p>
                    </div>

                    <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                      <span className="text-xs font-bold text-[#080808] font-mono">{addon.price}</span>
                      <button 
                        type="button" 
                        onClick={onOpenContact}
                        className="bg-white border border-zinc-250 hover:border-black text-[9px] font-sans uppercase font-bold tracking-widest px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        Add to Audit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* 2. Work Tab Custom Details Subpages */}
        {subPageId === "case-studies" && (() => {
          const caseStudiesData = [
            {
              client: "Glossy Cosmetics",
              niche: "Luxury Skincare / E-Commerce Shopify",
              metric: "+184% Organic Acquisition",
              overallRoi: "5.8x ROAS Avg",
              initialCac: "$54.00",
              finalCac: "$19.50",
              speedBefore: "3.2s",
              speedAfter: "0.7s",
              summary: "Scaling global user conversion funnels on premium Shopify storefronts to optimize user retention and combat ad-fatigue trends.",
              chartData: [2.1, 2.5, 3.8, 4.2, 5.1, 5.8],
              timeline: [
                { title: "Core Web Performance Speed Audits", desc: "Resolved a 3.2s load delay caused by oversized images and unoptimized JavaScript plugins, cutting cart abandonment rates by 42% on mobile." },
                { title: "Meta Conversions API Sync", desc: "Bypassed standard cookie limits by configuring a secure direct server-to-server tracker, boosting Meta matching score to 9.2/10." },
                { title: "UGC Video Strategy Sprint", desc: "Tested 22 benefit-first short video creatives focused on direct customer results, improving average initial watch time by 125% MoM." },
                { title: "Sustainable Scale & Retention Campaign", desc: "Raised ad budgets by 150% over our target threshold while securing a stable, certified 5.8x ROAS return on ad spend." }
              ]
            },
            {
              client: "Sitemark Systems",
              niche: "Enterprise B2B Project SaaS Hub",
              metric: "5.8% Stable Conversion Rate",
              overallRoi: "320% Lead Value Rise",
              initialCac: "$192.00",
              finalCac: "$88.00",
              speedBefore: "2.4s",
              speedAfter: "0.9s",
              summary: "Structuring near-instant Framer layout architectures combined with high-intent LinkedIn search funnel campaigns directed to decision-makers.",
              chartData: [1.2, 1.8, 2.2, 3.5, 4.8, 5.8],
              timeline: [
                { title: "High Velocity Value Copy", desc: "Ditched corporate description text for simple, benefit-focused value grids, lifting homepage signups by 33% immediately." },
                { title: "Targeted LinkedIn Sponsored Ads", desc: "Crafted executive specific feed promotions bypasses generic queries, isolating users from large corporations." },
                { title: "Interactive Pricing Tool Setup", desc: "Developed a direct drag slider for custom software licenses, increasing quote request books on the fly." },
                { title: "Sales CRM Automation Link", desc: "Implemented secure server pipelines sync to HubSpot queue folders immediately, eliminating manual lead tracking latency." }
              ]
            },
            {
              client: "Veloce Automotive",
              niche: "High-Ticket EV Specialty Showroom",
              metric: "+72% Drive Test Bookings",
              overallRoi: "12x Digital Account Yield",
              initialCac: "$310.00",
              finalCac: "$145.00",
              speedBefore: "4.1s",
              speedAfter: "1.1s",
              summary: "Calibrating hyper-focused geographic ads paired with verified local SEO crawl pages to capture high-value buyer searches in targeted zones.",
              chartData: [0.8, 1.1, 1.9, 2.4, 3.1, 3.8],
              timeline: [
                { title: "Primary Map Optimization", desc: "Updated local dealership profiles with premium studio photos and verified reviews to secure Page 1 Google local status." },
                { title: "Interactive Spec Builder Page", desc: "Built clean custom configuration layouts allowing buyers to customize vehicle specifications easily online." },
                { title: "Geofenced High-Intent Ads", desc: "Aimed ad spends precisely at luxury electric car targets within a 20 mile radius of showroom slots." },
                { title: "Review Acquisition Loop Auto", desc: "Triggered follow-ups automatically after every showroom visit, achieving vertical score scale and review velocity." }
              ]
            }
          ];

          const currentStudy = caseStudiesData[activeCaseIdx];

          return (
            <div className="space-y-12">
              {/* Header block */}
              <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 border-b border-zinc-200 pb-8">
                <div className="space-y-3 max-w-2xl text-left">
                  <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-neutral-900 bg-zinc-150 border border-zinc-250 px-3.5 py-1 rounded-full inline-block uppercase select-none">
                    CASE STUDIES & ARCHIVES
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-none">
                    In-Depth Growth Chronologies
                  </h1>
                  <p className="text-zinc-500 font-light text-xs sm:text-sm leading-relaxed max-w-xl">
                    Review live digital audit case studies detailing exact visual performance metrics, loading speeds, and customer conversion returns.
                  </p>
                </div>
                
                {/* Visual score card */}
                <div className="bg-neutral-950 border border-neutral-850 text-white rounded-2xl p-5 text-left shrink-0 shadow-xl relative overflow-hidden group select-none">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl" />
                  <span className="text-[8.5px] font-mono text-neutral-400 uppercase tracking-widest block font-bold mb-1">AGGREGATE PORTFOLIO GAIN</span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-3xl font-black text-emerald-400 tracking-tight">+184%</span>
                    <span className="text-xs text-neutral-300 font-light">Average Conversion Climb</span>
                  </div>
                </div>
              </div>

              {/* Selector Tabs matching premium UX */}
              <div className="flex flex-wrap gap-2 border-b border-zinc-150 pb-5">
                {caseStudiesData.map((study, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setActiveCaseIdx(idx);
                      setHoveredMonth(null);
                    }}
                    className={`px-5 py-3 rounded-2xl font-sans text-xs tracking-wider uppercase border transition-all cursor-pointer flex items-center space-x-2 ${
                      activeCaseIdx === idx 
                        ? "bg-[#080808] text-white border-black font-extrabold shadow-md scale-[1.01]"
                        : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-350 hover:text-zinc-800"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${activeCaseIdx === idx ? "bg-emerald-400 animate-pulse" : "bg-zinc-300"}`} />
                    <span>{study.client}</span>
                  </button>
                ))}
              </div>

              {/* Interactive Dashboard Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
                
                {/* Left side summary statistics */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="bg-white border border-zinc-200 rounded-3xl p-6.5 space-y-6 shadow-sm">
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">CASE PROFILE Overview</span>
                      <h4 className="text-xl font-bold text-neutral-900 tracking-tight">{currentStudy.client}</h4>
                      <span className="text-[10px] font-mono text-zinc-500 tracking-wider bg-zinc-50 border border-zinc-200 px-3 py-1 rounded inline-block uppercase select-none">
                        {currentStudy.niche}
                      </span>
                    </div>
                    
                    <p className="text-zinc-650 text-xs sm:text-[13px] leading-relaxed font-light font-sans">
                      {currentStudy.summary}
                    </p>

                    <div className="h-[1px] bg-zinc-150" />

                    {/* Metric comparisons */}
                    <div className="space-y-3">
                      <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">VERIFIED DELIVERABLE STATS</span>
                      
                      <div className="space-y-2.5">
                        <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-150 flex items-center justify-between">
                          <span className="text-xs text-zinc-500 font-light">Acquisition Cost (CAC)</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-zinc-400 line-through font-mono">{currentStudy.initialCac}</span>
                            <span className="text-xs text-emerald-600 font-bold font-mono">→ {currentStudy.finalCac}</span>
                          </div>
                        </div>

                        <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-150 flex items-center justify-between">
                          <span className="text-xs text-zinc-500 font-light">Framer Speed Score</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-zinc-400 line-through font-mono">{currentStudy.speedBefore}</span>
                            <span className="text-xs text-emerald-600 font-bold font-mono">→ {currentStudy.speedAfter}</span>
                          </div>
                        </div>

                        <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-150 flex items-center justify-between">
                          <span className="text-xs text-zinc-500 font-light">Account ROI Impact</span>
                          <div className="flex items-center">
                            <span className="text-xs text-emerald-500 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md font-mono font-bold">
                              {currentStudy.overallRoi}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button 
                      type="button"
                      onClick={onOpenContact}
                      className="w-full bg-[#080808] hover:bg-[#1a1a1a] text-white text-[10.5px] font-sans font-extrabold uppercase tracking-widest py-3.5 rounded-full transition-all flex items-center justify-center space-x-1.5 cursor-pointer select-none"
                    >
                      <span>Request equivalent Roadmap</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right side custom SVG Graph + TimelineSprints */}
                <div className="lg:col-span-8 space-y-8">
                  
                  {/* Glowing SVG Curve Container */}
                  <div className="bg-white border border-zinc-200 rounded-3xl p-6.5 space-y-4 shadow-sm relative overflow-hidden">
                    <div className="flex items-center justify-between gap-1">
                      <div className="space-y-0.5">
                        <h4 className="font-bold text-sm text-neutral-900 tracking-tight">Month-over-Month Acquisition Curve</h4>
                        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">Hover nodes to view tactical optimization achievements</span>
                      </div>
                      <span className="text-[10px] sm:text-xs font-mono font-bold text-emerald-500 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-150 shrink-0 text-center uppercase">
                        {currentStudy.metric}
                      </span>
                    </div>

                    {/* SVG canvas container box */}
                    <div className="h-68 w-full border border-zinc-100 rounded-2xl bg-[#fafafa] relative flex flex-col justify-end p-4 pt-12 overflow-visible">
                      
                      {/* Grid background markers */}
                      <div className="absolute inset-x-6 top-10 bottom-12 flex flex-col justify-between pointer-events-none opacity-40">
                        <div className="w-full h-[1px] bg-zinc-250 border-dashed" />
                        <div className="w-full h-[1px] bg-zinc-250 border-dashed" />
                        <div className="w-full h-[1px] bg-zinc-250 border-dashed" />
                        <div className="w-full h-[1px] bg-zinc-250 border-dashed" />
                      </div>

                      {/* Tooltip Overlay */}
                      {hoveredMonth !== null && (
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-[#0c0c0c]/98 backdrop-blur text-white p-3.5 rounded-2xl border border-neutral-800 shadow-2xl z-20 text-xs space-y-1.5 w-68 max-w-[90vw] animate-fade-in text-left select-none">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-wider">MONTH {hoveredMonth + 1} SPRINT</span>
                            <span className="text-[9.5px] bg-zinc-805 text-neutral-400 font-mono px-1.5 py-0.5 rounded text-white">{currentStudy.chartData[hoveredMonth]}% Performance</span>
                          </div>
                          <h5 className="font-bold text-zinc-200 text-[11.5px] leading-snug">{currentStudy.timeline[Math.min(hoveredMonth, 3)].title}</h5>
                          <p className="text-[10.5px] text-zinc-400 font-light leading-relaxed">{currentStudy.timeline[Math.min(hoveredMonth, 3)].desc}</p>
                        </div>
                      )}

                      {/* Canvas vectors */}
                      <svg className="w-full h-full absolute inset-0 overflow-visible z-10" viewBox="0 0 600 240" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id={`gradient-${activeCaseIdx}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        
                        {(() => {
                          const data = currentStudy.chartData;
                          const maxVal = 6.2;
                          const minVal = 0.5;
                          const widthTotal = 600;
                          const heightTotal = 150;
                          const topMargin = 50;
                          
                          const points = data.map((val, i) => {
                            const x = (i / (data.length - 1)) * (widthTotal - 84) + 42;
                            const y = heightTotal - ((val - minVal) / (maxVal - minVal)) * heightTotal + topMargin;
                            return { x, y, val, i };
                          });

                          const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                          const areaPath = `${linePath} L ${points[points.length - 1].x} ${heightTotal + topMargin} L ${points[0].x} ${heightTotal + topMargin} Z`;

                          return (
                            <>
                              <path d={areaPath} fill={`url(#gradient-${activeCaseIdx})`} />
                              
                              <path d={linePath} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                              {points.map((p, i) => (
                                <g 
                                  key={i} 
                                  onMouseEnter={() => setHoveredMonth(i)}
                                  onMouseLeave={() => setHoveredMonth(null)}
                                  className="cursor-pointer"
                                >
                                  <circle 
                                    cx={p.x} 
                                    cy={p.y} 
                                    r={hoveredMonth === i ? "8" : "5"} 
                                    fill={hoveredMonth === i ? "#080808" : "#10b981"} 
                                    stroke={hoveredMonth === i ? "#10b981" : "#ffffff"} 
                                    strokeWidth="2.5" 
                                    className="transition-all duration-150"
                                  />
                                  <text 
                                    x={p.x} 
                                    y={p.y - 12} 
                                    textAnchor="middle" 
                                    className="text-[9.5px] font-mono font-bold fill-neutral-800 transition-all font-semibold"
                                  >
                                    {p.val}%
                                  </text>
                                </g>
                              ))}
                            </>
                          );
                        })()}
                      </svg>

                      {/* X-Axis labels */}
                      <div className="flex justify-between px-6.5 text-[9px] font-mono text-zinc-400 font-bold uppercase tracking-wider relative z-10 pt-2 border-t border-zinc-150/60 mt-2">
                        <span>Month 1</span>
                        <span>Month 2</span>
                        <span>Month 3</span>
                        <span>Month 4</span>
                        <span>Month 5</span>
                        <span>Month 6</span>
                      </div>
                    </div>
                    
                    <span className="text-[10px] font-mono text-zinc-400 block text-center select-none">
                      ※ Hover cursor above coordinate nodes to investigate exact roadmap sequences
                    </span>
                  </div>

                  {/* Sprints Details */}
                  <div className="space-y-4">
                    <h5 className="font-sans font-bold text-neutral-900 text-xs sm:text-sm tracking-wider uppercase">
                      Chronological Deliverable Checklist
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {currentStudy.timeline.map((step, sIdx) => (
                        <div key={sIdx} className="bg-zinc-50 border border-zinc-150 hover:border-black p-5 rounded-3xl flex gap-3.5 transition-all text-left group">
                          <span className="text-xs font-mono font-bold bg-neutral-900 text-white w-5.5 h-5.5 rounded-full flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-emerald-500 transition-all select-none">
                            {sIdx + 1}
                          </span>
                          <div className="space-y-1">
                            <h5 className="font-bold text-neutral-900 text-xs sm:text-sm tracking-tight">{step.title}</h5>
                            <p className="text-zinc-550 text-[11px] leading-relaxed font-light">{step.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          );
        })()}

        {/* Results Portfolio Page */}
        {subPageId === "results-portfolio" && (() => {
          // Calculator settings based on selected industry multipliers
          const verticalParams = {
            ecommerce: { indAvgRate: 1.8, composeRate: 5.8, indAvgRoi: 2.1, composeRoi: 5.4, label: "Luxury E-Commerce", ticket: 85, metricLabel: "Orders Generated" },
            saas: { indAvgRate: 2.2, composeRate: 7.2, indAvgRoi: 1.8, composeRoi: 4.2, label: "B2B SaaS Hubs", ticket: 250, metricLabel: "Demos Booked" },
            local: { indAvgRate: 3.1, composeRate: 9.4, indAvgRoi: 2.5, composeRoi: 6.4, label: "Consumer Labs & Products", ticket: 120, metricLabel: "Lead Form Enquiries" }
          };

          const activeParams = verticalParams[roiVertical as "ecommerce" | "saas" | "local"] || verticalParams.ecommerce;
          
          // Formula projections
          const spend = roiAdSpend;
          const industryAttributedClicks = Math.round(spend / 1.50); // assuming static avg CPC
          const industryAverageConversions = Math.round(industryAttributedClicks * (activeParams.indAvgRate / 100));
          const composeConversions = Math.round(industryAttributedClicks * (activeParams.composeRate / 100));
          
          const industryReturn = Math.round(spend * activeParams.indAvgRoi);
          const composeReturn = Math.round(spend * activeParams.composeRoi);
          const incrementalSalesGain = composeReturn - industryReturn;

          const portfolioItems = [
            { title: "Glossy Cosmetics Headless Store", client: "Glossy Cosmetics", tag: "websites", metric: "+184% Organic Acquisition", text: "React 19 themed fast static custom Framer theme integrating direct Stripe conversion logic." },
            { title: "CRM Lead Pipeline Autopilot", client: "Sitemark CRM", tag: "analytics", metric: "99.4% Attribution Index", text: "Constructed secure server-to-server CAPI middleware tracking metadata straight to active Salesforce pipelines." },
            { title: "LinkedIn High Intent Squeeze funnel", client: "Apex Venture Lab", tag: "campaigns", metric: "7.2% Form Booking Ratio", text: "Targeted procurement managers with custom tailored lead-generation templates." },
            { title: "Meta Interactive Video UGC campaign", client: "Glossy Cosmetics", tag: "campaigns", metric: "5.4x Certified ROAS Scale", text: "Direct-response micro-sprints aimed strictly with high watch-ratio storyboards." },
            { title: "Veloce local EV dealership hub", client: "Veloce Automotive", tag: "websites", metric: "+72% Test Drive Bookings", text: "High contrast automotive configurations rendering instant quotes on local Google reviews." },
            { title: "SMS Lead Followup Automation Automation", client: "Chain Crypto Systems", tag: "analytics", metric: "-48% Inbound Lead Friction", text: "Custom automated SMS sequences triggering immediately after user calendar registration." }
          ];

          const filteredPortfolio = portfolioTag === "all" 
            ? portfolioItems 
            : portfolioItems.filter(item => item.tag === portfolioTag);

          return (
            <div className="space-y-12">
              
              {/* Header section */}
              <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 border-b border-zinc-200 pb-8">
                <div className="space-y-3 max-w-2xl text-left">
                  <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#080808] bg-zinc-100 border border-zinc-200 px-3.5 py-1 rounded-full inline-block uppercase select-none">
                    PERFORMANCE TELEMETRY
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-none">
                    Result/Portfolio Hub
                  </h1>
                  <p className="text-zinc-500 font-light text-xs sm:text-sm leading-relaxed max-w-xl">
                    Investigate actual real-world ROI stats, client acquisition reductions, and filter live portfolio websites deployed in 2026.
                  </p>
                </div>

                <div className="bg-emerald-950 text-emerald-400 border border-emerald-900/40 rounded-2xl p-4.5 text-left shrink-0 shadow-lg select-none">
                  <span className="text-[8px] font-mono uppercase tracking-widest block font-bold mb-1">CUMULATIVE MEDIAN OUTCOME</span>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-2.5xl font-black tracking-tight">5.4x average</span>
                    <span className="text-[10px] text-zinc-300 font-light">Direct Return ad spend (ROAS)</span>
                  </div>
                </div>
              </div>

              {/* 4 Core stat metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 select-none">
                {[
                  { title: "+184% Avg ROI", label: "Meta & Tik-Tok Campaigns", desc: "Outperforming older baselines" },
                  { title: "5.8% Conversion", label: "Framer Landing Rate", desc: "Average lead booking index" },
                  { title: "+210% Traffic", label: "SEO Authority Index", desc: "Compounding search crawls" },
                  { title: "99.4% Accuracy", label: "Tracking Event Matching", desc: "Server side post-cookie pixels" }
                ].map((score, sIdx) => (
                  <div key={sIdx} className="bg-white border border-zinc-200 duration-200 p-5 rounded-2xl text-center space-y-1.5 shadow-sm hover:border-black transition-all">
                    <span className="text-xl sm:text-2xl font-black font-sans text-neutral-950 tracking-tight">{score.title}</span>
                    <p className="text-[9px] text-[#080808] font-mono uppercase tracking-widest leading-none block font-extrabold">{score.label}</p>
                    <span className="text-[10px] text-zinc-400 font-light leading-none block">{score.desc}</span>
                  </div>
                ))}
              </div>

              {/* INTERACTIVE ROI POTENTIAL CONSOLE (CLIENT ATTRACTION DRAW) */}
              <div className="bg-[#0c0c0c] text-white rounded-3xl p-6.5 sm:p-10 border border-neutral-800 shadow-2xl relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
                
                <div className="relative z-10 space-y-8">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[10px] font-mono tracking-widest text-emerald-400 block uppercase font-bold">LIVE METRIC PERFORMANCE SIMULATOR</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Compare standard sector returns vs Compose System Scale</h3>
                    <p className="text-zinc-400 font-light text-xs sm:text-sm leading-relaxed max-w-2xl">
                      Adjust your estimated monthly advertising budget and select matching business vertical to see live visual conversions projected with verified peak agency models.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Simulator Filters & Range sliders */}
                    <div className="lg:col-span-6 space-y-6">
                      
                      {/* Vertical tab index */}
                      <div className="space-y-2">
                        <label className="text-[9.5px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">Select Business Arena</label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { val: "ecommerce", label: "E-Commerce" },
                            { val: "saas", label: "B2B SaaS" },
                            { val: "local", label: "Local product" }
                          ].map((tab) => (
                            <button
                              key={tab.val}
                              type="button"
                              onClick={() => setRoiVertical(tab.val)}
                              className={`px-3 py-2 text-[10px] font-sans font-bold uppercase tracking-wider rounded-xl border transition-all cursor-pointer text-center truncate ${
                                roiVertical === tab.val 
                                  ? "bg-white text-black border-white shadow-lg font-black"
                                  : "bg-[#151515] text-zinc-450 border-neutral-800 hover:text-white"
                              }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Slider controls */}
                      <div className="space-y-3 p-5 bg-[#151515] border border-neutral-850 rounded-2xl">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">Monthly Ad Spend budget</span>
                          <span className="text-lg font-black text-emerald-400 font-mono">${roiAdSpend.toLocaleString()}</span>
                        </div>
                        
                        <input
                          type="range"
                          min="5000"
                          max="100000"
                          step="5000"
                          value={roiAdSpend}
                          onChange={(e) => setRoiAdSpend(parseInt(e.target.value))}
                          className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                        />
                        <div className="flex items-center justify-between text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                          <span>$5k Minimum</span>
                          <span>$100k Max capacity</span>
                        </div>
                      </div>

                      {/* Side deliverables notes cards */}
                      <div className="p-4 bg-zinc-900/30 rounded-2xl border border-neutral-800 space-y-2">
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold block">SIMULATION MODELING SPECIFICATIONS</span>
                        <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                          Estimations computed based on median CRM acquisition benchmarks in {activeParams.label} campaigns comparing a sector-standard conversion benchmark of {activeParams.indAvgRate}% conversion rate vs our peak record conversion rate of {activeParams.composeRate}%.
                        </p>
                      </div>

                    </div>

                    {/* Results visuals grid */}
                    <div className="lg:col-span-6 bg-neutral-900 border border-neutral-800 p-6 sm:p-7.5 rounded-3xl space-y-6">
                      
                      <div className="space-y-4">
                        <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">PROJECTED QUARTERLY TELEMETRY OUTCOME</span>
                        
                        {/* 1st column: Conversions */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-zinc-405 font-light">Estimated {activeParams.metricLabel} (Monthly)</span>
                            <span className="font-mono text-white text-xs font-bold leading-none">{industryAverageConversions} vs <span className="text-emerald-400 font-bold">{composeConversions}</span></span>
                          </div>
                          
                          {/* Comparative visual bar columns */}
                          <div className="h-6.5 bg-[#181818] rounded-full overflow-hidden flex items-center relative p-1">
                            <motion.div 
                              className="h-full bg-zinc-650 rounded-full" 
                              animate={{ width: `${(industryAverageConversions / composeConversions) * 100}%` }}
                              transition={{ duration: 0.25 }}
                            />
                            <span className="absolute left-3.5 text-[9px] font-mono font-bold text-white uppercase tracking-widest">Sector Avg Conversions</span>
                          </div>

                          <div className="h-6.5 bg-[#181818] rounded-full overflow-hidden flex items-center relative p-1 border border-emerald-900/40">
                            <motion.div 
                              className="h-full bg-emerald-500 rounded-full" 
                              animate={{ width: "100%" }}
                              transition={{ duration: 0.25 }}
                            />
                            <span className="absolute left-3.5 text-[9px] font-mono font-bold text-neutral-950 uppercase tracking-widest">Compose Conversions</span>
                          </div>
                        </div>

                        {/* 2nd column: Attributed Revenue */}
                        <div className="space-y-2 pt-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-zinc-400 font-light">Projected Net ROI Worth</span>
                            <span className="font-mono text-white text-xs font-bold font-semibold">${industryReturn.toLocaleString()} vs <span className="text-emerald-400">${composeReturn.toLocaleString()}</span></span>
                          </div>

                          <div className="h-6.5 bg-[#111111] rounded-full overflow-hidden flex items-center relative p-1">
                            <motion.div 
                              className="h-full bg-zinc-600 rounded-full" 
                              animate={{ width: `${(industryReturn / composeReturn) * 100}%` }}
                              transition={{ duration: 0.25 }}
                            />
                            <span className="absolute left-3.5 text-[9px] font-mono font-bold text-white uppercase tracking-widest">Average ROI return</span>
                          </div>

                          <div className="h-6.5 bg-[#111111] rounded-full overflow-hidden flex items-center relative p-1 border border-emerald-900/45">
                            <motion.div 
                              className="h-full bg-emerald-400 rounded-full" 
                              animate={{ width: "100%" }}
                              transition={{ duration: 0.25 }}
                            />
                            <span className="absolute left-3.5 text-[9px] font-mono font-bold text-neutral-950 uppercase tracking-widest">Compose Projected Return</span>
                          </div>
                        </div>

                      </div>

                      <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                        <div className="text-left space-y-0.5">
                          <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-widest">Incremental net gain</span>
                          <span className="text-2xl font-black text-emerald-400 font-mono">+${incrementalSalesGain.toLocaleString()}</span>
                        </div>
                        
                        <button 
                          type="button"
                          onClick={onOpenContact}
                          className="bg-white hover:bg-neutral-100 text-black text-[9.5px] font-sans font-extrabold uppercase tracking-widest px-4.5 py-3 rounded-full cursor-pointer transition-colors shadow-md select-none"
                        >
                          Lock in peak Return
                        </button>
                      </div>

                    </div>

                  </div>
                </div>
              </div>

              {/* FILTERABLE PORTFOLIO grid GALLERY */}
              <div className="space-y-6">
                
                {/* Section filter controls */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-zinc-200 pb-4 gap-4">
                  <span className="text-xs font-sans font-bold text-neutral-900 uppercase tracking-widest block text-left">
                    Filter Custom Deployed Projects
                  </span>
                  
                  <div className="flex flex-wrap gap-1 bg-zinc-100 border border-zinc-200 p-1 rounded-full text-xs">
                    {[
                      { val: "all", label: "All Projects" },
                      { val: "websites", label: "Websites" },
                      { val: "campaigns", label: "Ad Campaigns" },
                      { val: "analytics", label: "Analytics" }
                    ].map((tab) => (
                      <button
                        key={tab.val}
                        type="button"
                        onClick={() => setPortfolioTag(tab.val)}
                        className={`px-3.5 py-1.5 rounded-full font-sans text-[10.5px] uppercase tracking-wider transition-all cursor-pointer ${
                          portfolioTag === tab.val 
                            ? "bg-white text-black font-semibold shadow-sm"
                            : "text-zinc-500 hover:text-zinc-800"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Portfolio items grid cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPortfolio.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="bg-zinc-50 border border-zinc-150 rounded-3xl overflow-hidden hover:border-black transition-colors flex flex-col justify-between text-left shadow-sm group relative"
                      onMouseEnter={() => setHoveredPortfolioItem(idx)}
                      onMouseLeave={() => setHoveredPortfolioItem(null)}
                    >
                      <div className="p-6.5 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">CASE: {item.client}</span>
                          <span className="text-[8.5px] font-mono tracking-wider bg-zinc-200/60 border border-zinc-250 px-2 py-0.5 rounded-md text-zinc-650 uppercase font-semibold">
                            {item.tag}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <h4 className="text-lg font-bold text-neutral-900 tracking-tight group-hover:text-emerald-600 transition-colors leading-snug">
                            {item.title}
                          </h4>
                          <span className="text-xs sm:text-[13px] font-sans font-bold text-emerald-500 font-semibold block">{item.metric}</span>
                        </div>

                        <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">
                          {item.text}
                        </p>
                      </div>

                      <div className="px-6.5 pb-6">
                        <button 
                          type="button"
                          onClick={onOpenContact}
                          className="w-full bg-white border border-zinc-200 hover:border-black text-[10px] font-sans font-bold uppercase tracking-widest py-3 rounded-xl cursor-not-allowed transition-colors text-center select-none"
                        >
                          Request project dossier
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          );
        })()}

        {/* INDUSTRIES WE SERVE */}
        {subPageId === "industries-we-serve" && (() => {
          const industriesDetailData = [
            {
              name: "Luxury E-Commerce",
              metric: "+148% Conversion Average",
              indAvg: "1.8%",
              composeAvg: "5.8%",
              focus: "Deploying headless Shopify structures combined with high performance visual landing systems and conversions PIXEL tracking.",
              frictionPoints: [
                { title: "Rising Ad CPC Prices", desc: "Counteracting CPC trends with localized creator campaigns creating dynamic direct response watches." },
                { title: "Abandoned Shopping Baskets", desc: "Ditching checkout friction roadblocks and implementing custom post checkout upsell prompts." },
                { title: "Slow Page Content Speeds", desc: "Resolving performance bottlenecks on bloated visual layers to hit Core Web Vitals >95+." }
              ],
              cases: ["Glossy Skincare Launch", "Sitemark Apparel Scale"],
              color: "emerald-501"
            },
            {
              name: "B2B Tech & SaaS",
              metric: "7.2% Form Booking Ratio",
              indAvg: "2.2%",
              composeAvg: "7.2%",
              focus: "Hyper target LinkedIn buyer filters paired with direct automatic HubSpot tracking loops directed straight to sales.",
              frictionPoints: [
                { title: "Cold Pipeline Stagnation", desc: "Constructing instant interactive sliders and whitepapers that solve real problems to capture buyers." },
                { title: "Manual CRM Leads Latency", desc: "Integrating clean server side secure pipelines directly into sales team dashboards on the fly." },
                { title: "Generic Corporate Jargon", desc: "Bypassing vague mission statements and implementing clear, benefit centric data comparison lists." }
              ],
              cases: ["Automation CRM Launch", "Chain Crypto Metrics"],
              color: "emerald-500"
            },
            {
              name: "Consumer Labs & Products",
              metric: "5.4x Average ROAS Scale",
              indAvg: "2.1%",
              composeAvg: "6.4%",
              focus: "Leveraging custom viral video structures and high conversion micro-funnels.",
              frictionPoints: [
                { title: "High CAC", desc: "Leverage retargeting arrays in combination with localized UGC creators." },
                { title: "Short LTV", desc: "Configure post-purchase subscription sequences and email workflows." },
                { title: "Low Engagement", desc: "Ditch stock assets and run real, high contrast studio-shot videos." }
              ],
              cases: ["Leafe Beverage Pipeline", "Penta Wellness Launch"],
              color: "indigo-505"
            },
            {
              name: "Real Estate & High-Ticket Services",
              metric: "+112% Booking Increases",
              indAvg: "3.1%",
              composeAvg: "9.4%",
              focus: "Setting up auto-qualification survey flows and automated calendar invitation triggers.",
              frictionPoints: [
                { title: "Unqualified Calls", desc: "Add mandatory multi-step survey grids before calendar selection." },
                { title: "High No-Shows", desc: "Deploy SMS sequence reminders with pre-call brief deliverables." },
                { title: "Manual Scheduling", desc: "Sync custom availability portals with secure Google CRM tools." }
              ],
              cases: ["Prime Real Estate Launch", "Veloce electric showroom scaling"],
              color: "rose-500"
            }
          ];

          const activeInd = industriesDetailData[activeIndustryIdx] || industriesDetailData[0];

          return (
            <div className="space-y-12">
              
              {/* Header block */}
              <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 border-b border-zinc-200 pb-8">
                <div className="space-y-3 max-w-2xl text-left">
                  <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#080808] bg-zinc-100 border border-zinc-200 px-3.5 py-1 rounded-full inline-block uppercase select-none">
                    SECTOR COMMODITIES
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-none">
                    INDUSTRIES WE SERVE
                  </h1>
                  <p className="text-zinc-500 font-light text-xs sm:text-sm leading-relaxed max-w-xl">
                    We do not deploy lazy cookie-cutter strategies. We customize our conversion engines strictly around unique sector bottlenecks.
                  </p>
                </div>

                <div className="bg-[#080808] text-white border border-neutral-800 rounded-2xl p-5 text-left shrink-0 shadow-lg select-none">
                  <span className="text-[8.5px] font-mono uppercase tracking-widest text-[#10B981] block font-bold mb-1">Peak calibrated standard</span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-3xl font-black tracking-tight">+112%</span>
                    <span className="text-xs text-neutral-305 font-light">Median booking scaling</span>
                  </div>
                </div>
              </div>

              {/* Selector Tabs mapping 4 industries */}
              <div className="flex flex-wrap gap-2.5 border-b border-zinc-150 pb-5">
                {industriesDetailData.map((ind, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIndustryIdx(idx)}
                    className={`px-5 py-3 rounded-2xl font-sans text-xs tracking-wider uppercase border transition-all cursor-pointer flex items-center space-x-2 ${
                      activeIndustryIdx === idx 
                        ? "bg-[#080808] text-white border-black font-extrabold shadow-md scale-[1.01]"
                        : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-350 hover:text-zinc-800"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${activeIndustryIdx === idx ? "bg-emerald-400" : "bg-zinc-300"}`} />
                    <span>{ind.name}</span>
                  </button>
                ))}
              </div>

              {/* Display detailed comparative grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
                
                {/* Left side comparative charts and focus points */}
                <div className="lg:col-span-8 space-y-8">
                  
                  {/* COMPARATIVE HORIZONTAL VISUAL BAR CHART */}
                  <div className="bg-white border border-zinc-200 rounded-3xl p-6.5 space-y-5 shadow-sm">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest block font-bold">SECTOR CONVERSION EFFICIENCY INDEX</span>
                      <h4 className="font-bold text-neutral-900 text-sm tracking-tight">Standard Conversion Benchmark Comparison</h4>
                    </div>

                    <div className="space-y-4 pt-1">
                      
                      {/* Industry standard */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-mono font-bold">
                          <span className="text-zinc-500">Other Agencies / Standard Average</span>
                          <span className="text-zinc-500">{activeInd.indAvg} Conversion Avg</span>
                        </div>
                        <div className="h-6 bg-zinc-100 rounded-full overflow-hidden p-0.5">
                          <motion.div 
                            className="h-full bg-zinc-350 rounded-full" 
                            animate={{ width: "25%" }}
                            transition={{ duration: 0.25 }}
                          />
                        </div>
                      </div>

                      {/* Compose peak standard */}
                      <div className="space-y-1.5 pt-2">
                        <div className="flex items-center justify-between text-xs font-mono font-bold">
                          <span className="text-emerald-700">Compose Calibrated Engine</span>
                          <span className="text-emerald-600 font-extrabold">{activeInd.composeAvg} Peak Level</span>
                        </div>
                        <div className="h-6 bg-emerald-50 rounded-full overflow-hidden p-0.5 border border-emerald-250">
                          <motion.div 
                            className="h-full bg-emerald-500 rounded-full" 
                            animate={{ width: "94%" }}
                            transition={{ duration: 0.25 }}
                          />
                        </div>
                      </div>

                      <span className="text-[10px] font-mono text-zinc-400 block pt-1">
                        ※ Represents median results validated on active campaign audits in 2026.
                      </span>

                    </div>
                  </div>

                  {/* Friction points lists */}
                  <div className="space-y-4">
                    <h4 className="font-sans font-bold text-neutral-900 text-xs sm:text-sm tracking-wider uppercase">
                      Core Friction Points Resolved by Compose
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {activeInd.frictionPoints.map((pt, pIdx) => (
                        <div key={pIdx} className="bg-zinc-50 border border-zinc-150 p-5 rounded-2xl text-left space-y-2.5">
                          <div className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <h5 className="font-bold text-neutral-950 text-xs sm:text-sm tracking-tight uppercase leading-snug">{pt.title}</h5>
                          </div>
                          <p className="text-zinc-500 text-[11px] leading-relaxed font-light">{pt.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right side consultation bento block and client cases list */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Focus Card container */}
                  <div className="bg-white border border-zinc-200 rounded-3xl p-6.5 space-y-4 shadow-sm">
                    <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest font-bold block">TACTICAL FOCUS POINT</span>
                    <p className="text-neutral-900 text-xs sm:text-[13px] leading-relaxed font-light">
                      {activeInd.focus}
                    </p>
                    
                    <div className="h-[1px] bg-zinc-150" />

                    <div className="space-y-2.5 text-left">
                      <span className="text-[9.5px] font-mono text-zinc-400 uppercase tracking-widest font-bold block">MATCHED STUDY ARCHIVES</span>
                      <div className="space-y-1.5 flex flex-col items-start">
                        {activeInd.cases.map((cs, cIdx) => (
                          <span key={cIdx} className="bg-zinc-50 border border-zinc-200 px-3.5 py-1.5 rounded-xl text-[10.5px] font-mono font-medium text-zinc-650 tracking-wide inline-block shadow-sm">
                            📁 {cs}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Callout action container block */}
                  <div className="bg-neutral-950 text-white rounded-3xl p-6 shadow-xl space-y-4 border border-neutral-850 relative overflow-hidden text-center select-none">
                    <div className="absolute top-0 left-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl" />
                    <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase block">Consulting Squad</span>
                    <h4 className="font-bold text-sm tracking-wide">Ready to configure a tailored conversion engine for {activeInd.name}?</h4>
                    <button 
                      type="button" 
                      onClick={onOpenContact}
                      className="w-full bg-[#fbfbfb] hover:bg-white text-black text-xs font-bold uppercase tracking-widest py-3.5 rounded-full cursor-pointer transition-all border border-zinc-200 shadow"
                    >
                      Establish Sector Strategy Call
                    </button>
                  </div>

                </div>

              </div>
            </div>
          );
        })()}

        {/* 3. About Tab Custom Details Subpages */}
        {subPageId === "our-story" && (
          <div className="space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">OUR STORY</span>
              <h1 className="text-3xl font-bold text-neutral-900 tracking-tight leading-none">The Story of Compose</h1>
              <p className="text-zinc-650 font-light max-w-2xl text-sm leading-relaxed">
                Founded on the belief that digital connections must be rooted in strategic visual balance and programmatic performance scaling.
              </p>
            </div>

            {/* Timeline Milestones layout */}
            <div className="space-y-6 pt-4 relative before:absolute before:top-4 before:bottom-4 before:left-3.5 before:w-[1.5px] before:bg-zinc-200">
              {[
                { yr: "2021", title: "Origination of Core Concept", desc: "Formed as a boutique programmatic ad house focused on scaling early stage direct-to-consumer pipelines." },
                { yr: "2023", title: "Scale to Full Stack Solutions", desc: "Recruited world-class interactive react specialists and designers to build bespoke digital interfaces." },
                { yr: "2025", title: "Launch of Conversion Engines", desc: "Consolidated all metrics auditing tools and launch engines into standard compound ROI frameworks." }
              ].map((milestone, mIdx) => (
                <div key={mIdx} className="flex gap-6 relative pl-10 md:pl-12 group">
                  <div className="absolute top-1.5 left-1 w-5 h-5 rounded-full bg-white border-2 border-black flex items-center justify-center shrink-0 group-hover:bg-[#080808] transition-colors z-10" />
                  
                  <div className="bg-zinc-50 border border-zinc-150 p-6 rounded-2xl shadow-sm text-left flex-grow space-y-1.5 hover:border-black transition-colors">
                    <span className="text-xs font-mono font-bold text-zinc-400 block tracking-widest">{milestone.yr}</span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#080808] tracking-tight">{milestone.title}</h3>
                    <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Team subpage */}
        {subPageId === "team" && (
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">OUR TEAM</span>
              <h1 className="text-3xl font-bold text-neutral-900 tracking-tight leading-none">The Compose Creative Squad</h1>
              <p className="text-zinc-650 font-light max-w-2xl text-sm leading-relaxed font-light">
                Meet our core engineering, design, and marketing leads dedicated to deploying high-converting strategic digital campaigns.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4">
              {[
                { name: "Jane Mills", role: "Developer Expert", image: "https://framerusercontent.com/images/w97VjVZi5sfMh3689AOYRHrC0M.jpg" },
                { name: "Julio Bricks", role: "UI Designer Expert", image: "https://framerusercontent.com/images/F4lZ7yalGrGQ6QH3p8OgWFAEKU.jpg" },
                { name: "Klara Klarsson", role: "Conversion Analyst", image: "https://framerusercontent.com/images/F6bfabhFmBUvadmV2XBcG5rix0.jpg" }
              ].map((member, idx) => (
                <div key={idx} className="bg-white border border-zinc-150 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="aspect-[4/5] bg-zinc-50 overflow-hidden">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover filter brightness-[0.98]" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-4 space-y-0.5">
                    <h4 className="font-bold text-[#080808] text-sm sm:text-base tracking-tight">{member.name}</h4>
                    <p className="text-[10px] sm:text-[11px] font-mono tracking-wide text-zinc-400 uppercase leading-none">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Why Us subpage */}
        {subPageId === "why-us" && (
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">WHY CHOOSE US?</span>
              <h1 className="text-3xl font-bold text-neutral-900 tracking-tight leading-none">Double Digit Growth Frameworks</h1>
              <p className="text-zinc-650 font-light max-w-2xl text-sm leading-relaxed font-light">
                Discover the direct values and telemetry-backed engineering systems that align our client strategies to yield stable 5x average ROI.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {[
                { title: "No Tech Larping", desc: "No unrequested complex logs, false terminal states, mock status flags, or clutter. Humble, raw human focus on conversions.", icon: Hourglass },
                { title: "SLA Guaranteed ROI", desc: "We bind our recurring agency metrics strictly around business qualified pipelines, meeting books, and checkout audits.", icon: ShieldCheck },
                { title: "Instant React Velocity", desc: "Custom React 18 & digital engines deliver near-instant loading times with near zero layout shifts (Core Vitals >95).", icon: Rocket }
              ].map((val, idx) => {
                const IconComp = val.icon;
                return (
                  <div key={idx} className="bg-zinc-50 border border-zinc-150 p-6 rounded-2xl space-y-3 text-left hover:border-black transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shadow-sm shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-[#080808] text-sm/snug sm:text-base/snug tracking-tight uppercase">{val.title}</h3>
                    <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed font-light">{val.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. Resources Tab Custom Details Subpages */}
        {subPageId === "free-tools" && (
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">FREE UTILITIES - ON DEMAND SCANNER</span>
              <h1 className="text-3xl font-bold text-neutral-900 tracking-tight leading-none">The 2026 Instant site SEO & Speed Auditor</h1>
              <p className="text-zinc-650 font-light max-w-2xl text-sm leading-relaxed">
                Test your current website speed and search metadata compliance parameters natively on our server validator in under 5 seconds.
              </p>
            </div>

            {/* Checker Core Card */}
            <div className="bg-zinc-50 border border-zinc-150 rounded-3xl p-6.5 sm:p-10 space-y-6 shadow-sm">
              <div className="space-y-2 max-w-xl">
                <label className="text-xs font-mono font-bold text-zinc-400 uppercase block">Declared Landing Domain URL</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="url"
                    placeholder="https://mybusinesssite.com"
                    value={auditDomain}
                    onChange={(e) => setAuditDomain(e.target.value)}
                    disabled={isAuditing}
                    className="bg-white border border-zinc-200 rounded-full px-5 py-3.5 text-xs text-neutral-900 outline-none flex-grow placeholder-zinc-350 shadow-sm focus:border-zinc-500 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={startAudit}
                    disabled={isAuditing || !auditDomain}
                    className="bg-neutral-900 hover:bg-[#151515] active:scale-95 disabled:opacity-40 text-white font-sans text-xs uppercase tracking-widest font-extrabold px-6 py-4 rounded-full cursor-pointer transition-all shrink-0 shadow flex items-center justify-center space-x-1.5"
                  >
                    <span>{isAuditing ? "Scanning Site..." : "Start Free Audit →"}</span>
                  </button>
                </div>
              </div>

              {/* Progress logger */}
              {isAuditing && (
                <div className="bg-neutral-950 text-emerald-400 font-mono text-[11px] p-6 rounded-2xl space-y-2 border border-neutral-850 shadow-lg select-none">
                  {auditProgress.map((line, idx) => (
                    <div key={idx} className="flex items-center space-x-2 animate-fade-in">
                      <span className="text-zinc-600">❯</span>
                      <span>{line}</span>
                    </div>
                  ))}
                  {auditStep < 6 && (
                    <div className="flex items-center space-x-1.5 pt-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                      <span className="text-zinc-500 italic">Streaming core speed parameters...</span>
                    </div>
                  )}
                </div>
              )}

              {/* Final score card */}
              {auditResult && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 items-start select-none animate-fade-in">
                  
                  {/* Big circle rating */}
                  <div className="md:col-span-4 bg-[#080808] text-white rounded-2xl p-6 border border-neutral-800 text-center space-y-4 shadow-xl">
                    <span className="text-[10px] font-mono tracking-widest text-[#8a8a8f] block uppercase">ESTIMATED LAUNCH SCORE</span>
                    <div className="w-28 h-28 rounded-full border-4 border-emerald-400 flex flex-col items-center justify-center mx-auto shadow-lg shadow-emerald-400/10">
                      <span className="text-3xl font-extrabold tracking-tighter text-white">{auditResult.score}</span>
                      <span className="text-[10px] text-zinc-500 font-mono uppercase leading-none">of 100</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-sm tracking-wide text-white">Above 80 standard threshold</h4>
                      <p className="text-[11px] text-zinc-400 font-light">Moderate improvements required to achieve standard absolute authority on Google.</p>
                    </div>
                  </div>

                  {/* Core vitals detail and list of improvements */}
                  <div className="md:col-span-8 space-y-6 bg-white border border-zinc-200/50 p-6 rounded-2xl shadow-sm">
                    <div className="grid grid-cols-3 gap-3 text-center border-b border-zinc-100 pb-4">
                      <div>
                        <span className="text-xs font-mono text-zinc-400 uppercase block tracking-widest">Image Paint (LCP)</span>
                        <span className="text-base font-bold text-[#080808]">{auditResult.vitals.lcp}</span>
                      </div>
                      <div>
                        <span className="text-xs font-mono text-zinc-400 uppercase block tracking-widest">Input Delay (FID)</span>
                        <span className="text-base font-bold text-[#080808]">{auditResult.vitals.fid}</span>
                      </div>
                      <div>
                        <span className="text-xs font-mono text-zinc-400 uppercase block tracking-widest">Layout Shift (CLS)</span>
                        <span className="text-base font-bold text-[#080808]">{auditResult.vitals.cls}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <span className="text-xs font-mono text-amber-500 font-bold uppercase tracking-wider block">🚨 Actionable Warnings ({auditResult.issues.length})</span>
                        <ul className="space-y-1.5 text-xs text-zinc-650 leading-relaxed font-light">
                          {auditResult.issues.map((issue: string, idx: number) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="text-amber-500 font-bold mt-0.5">•</span>
                              <span>{issue}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-zinc-50">
                        <span className="text-xs font-mono text-emerald-500 font-bold uppercase tracking-wider block">✓ Verified Positives ({auditResult.positives.length})</span>
                        <ul className="space-y-1.5 text-xs text-zinc-650 leading-relaxed font-light">
                          {auditResult.positives.map((pos: string, idx: number) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="text-emerald-500 font-bold mt-0.5">•</span>
                              <span>{pos}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button 
                      type="button" 
                      onClick={onOpenContact}
                      className="w-full bg-[#080808] hover:bg-[#151515] text-white text-xs font-sans uppercase tracking-widest font-extrabold py-3.5 rounded-xl cursor-pointer select-none text-center block mt-3"
                    >
                      Schedule free tech audit audit review call with engineer
                    </button>
                  </div>

                </div>
              )}

            </div>
          </div>
        )}

        {/* FAQs list */}
        {subPageId === "faqs" && (
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">FAQS SECTION</span>
              <h1 className="text-3xl font-bold text-neutral-900 tracking-tight leading-none">Frequently Answered Queries</h1>
              <p className="text-zinc-650 font-light max-w-2xl text-sm leading-relaxed">
                Clear human explanations of billing, integrations, retargeting rules, execution SLAs, and custom visual design structures.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {faqs.map((faq, idx) => {
                const isOpen = expandedFaqIdx === idx;
                return (
                  <div key={idx} className="bg-zinc-50 border border-zinc-150 rounded-2xl overflow-hidden transition-colors">
                    <button
                      type="button"
                      onClick={() => setExpandedFaqIdx(isOpen ? null : idx)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between text-neutral-900 hover:text-black font-semibold font-sans text-xs sm:text-sm tracking-wide uppercase cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <span className="text-base text-zinc-400 shrink-0 ml-4 font-normal">{isOpen ? "−" : "+"}</span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-6 pb-6 pt-1 text-zinc-500 font-sans text-xs sm:text-[13px] leading-relaxed font-light border-t border-zinc-100">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. Contact Tab Custom Details Subpages */}
        {subPageId === "book-free-call" && (
          <div className="space-y-8 text-center max-w-2xl mx-auto">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase block">DIRECT BOOKING SESSION</span>
              <h1 className="text-3xl font-bold text-neutral-900 tracking-tight leading-none">Secure a free strategy audit call</h1>
              <p className="text-zinc-500 text-xs sm:text-sm font-light leading-relaxed">
                Pick an available day and time slot to discuss custom qualified conversions pipelines directly with our marketing strategists.
              </p>
            </div>

            {!bookingCompleted ? (
              <div className="bg-zinc-50 border border-zinc-150 p-6 sm:p-8 rounded-3xl text-left space-y-6 shadow-sm">
                
                {/* 1. Date options */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest block">1. Select Target Date</span>
                  <div className="flex flex-wrap gap-2">
                    {dates.map((dt) => (
                      <button
                        key={dt}
                        type="button"
                        onClick={() => { setSelectedDate(dt); setBookingCompleted(false); }}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-mono tracking-wider border transition-all cursor-pointer ${
                          selectedDate === dt 
                            ? "bg-[#080808] text-white border-[#080808] font-bold shadow-sm"
                            : "bg-white text-zinc-650 border-zinc-250 hover:bg-zinc-50"
                        }`}
                      >
                        {dt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Timeslots */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest block">2. Select Time (UTC)</span>
                  <div className="flex flex-col sm:flex-row gap-2 flex-wrap">
                    {timeSlots.map((ts) => (
                      <button
                        key={ts}
                        type="button"
                        onClick={() => setSelectedTimeSlot(ts)}
                        className={`px-4 py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                          selectedTimeSlot === ts 
                            ? "bg-[#080808] text-white border-[#080808] shadow-sm"
                            : "bg-white text-zinc-500 border-zinc-200 hover:bg-zinc-50"
                        }`}
                      >
                        {ts}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Inputs */}
                <div className="space-y-4 pt-2 border-t border-zinc-200/80">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] sm:text-xs font-mono font-bold text-zinc-400 uppercase">Human Name</label>
                      <input
                        type="text"
                        placeholder="Marcus Thorne"
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-zinc-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] sm:text-xs font-mono font-bold text-zinc-400 uppercase">Email Address</label>
                      <input
                        type="email"
                        placeholder="marcus@sitemark.com"
                        value={bookingForm.email}
                        onChange={(e) => setBookingForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-zinc-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] sm:text-xs font-mono font-bold text-zinc-400 uppercase">Strategic Goals / Brief (Optional)</label>
                    <textarea
                      rows={2}
                      placeholder="We need to optimize our custom Framer layout speed and audit our programmatic Meta attribution..."
                      value={bookingForm.brief}
                      onChange={(e) => setBookingForm(prev => ({ ...prev, brief: e.target.value }))}
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-zinc-500"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="button"
                  onClick={() => {
                    if (bookingForm.name && bookingForm.email && selectedTimeSlot) {
                      setBookingCompleted(true);
                    }
                  }}
                  disabled={!bookingForm.name || !bookingForm.email || !selectedTimeSlot}
                  className="w-full bg-neutral-900 hover:bg-[#151515] active:scale-95 disabled:opacity-40 text-white font-sans text-xs uppercase tracking-widest font-extrabold py-4 rounded-xl cursor-pointer transition-all text-center flex items-center justify-center space-x-1.5"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Secure meeting for {selectedDate} at {selectedTimeSlot || "??:??"}</span>
                </button>

              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-zinc-50 border border-zinc-200 p-8 rounded-3xl space-y-6 text-center shadow-lg"
              >
                <div className="w-16 h-16 bg-[#080808] border border-neutral-800 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#8a8a8f] uppercase block">CONFIRMED APPOINTMENT</span>
                  <h3 className="text-2xl font-bold text-neutral-900 tracking-tight">Free strategy call is secured!</h3>
                  <p className="text-zinc-505 text-xs sm:text-[13px] leading-relaxed font-light max-w-sm mx-auto">
                    Thanks {bookingForm.name}. We have dispatched a secure calendar invite link containing target agenda coordinates to <strong className="text-black font-semibold">{bookingForm.email}</strong>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onBack}
                  className="bg-[#080808] hover:bg-[#151515] text-[#F5F5F5] font-sans text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full cursor-pointer transition-colors"
                >
                  Back to workspace
                </button>
              </motion.div>
            )}

          </div>
        )}

        {/* General Enquiry Form */}
        {subPageId === "general-enquiry" && (
          <div className="space-y-8 max-w-xl mx-auto">
            <div className="space-y-3 text-center">
              <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">SECURE TRANSMISSION PORT</span>
              <h1 className="text-3xl font-bold text-neutral-900 tracking-tight leading-none">General Project Enquiry</h1>
              <p className="text-zinc-500 text-xs sm:text-sm font-light leading-relaxed max-w-sm mx-auto">
                Outline your project specs directly below to obtain a custom roadmap within standard 12-hour response window.
              </p>
            </div>

            {!enquirySent ? (
              <div className="bg-zinc-50 border border-zinc-150 rounded-3xl p-6.5 sm:p-8 space-y-5 shadow-sm text-left">
                
                <div className="space-y-1.5">
                  <label className="text-[10px] sm:text-xs font-mono font-bold text-zinc-400 uppercase">Human Name</label>
                  <input
                    type="text"
                    placeholder="Marcus Thorne"
                    value={enquiryForm.name}
                    onChange={(e) => setEnquiryForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-zinc-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] sm:text-xs font-mono font-bold text-zinc-400 uppercase">Corporate Email</label>
                  <input
                    type="email"
                    placeholder="marcus@sitemark.com"
                    value={enquiryForm.email}
                    onChange={(e) => setEnquiryForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-zinc-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] sm:text-xs font-mono font-bold text-zinc-400 uppercase">Primary Goal</label>
                    <select
                      value={enquiryForm.goal}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, goal: e.target.value }))}
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-indigo-500 cursor-pointer"
                    >
                      <option>ROI Scaling</option>
                      <option>Pixel-Smooth Web Design</option>
                      <option>Brand Authority Revamp</option>
                      <option>Full Retainer Audit</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] sm:text-xs font-mono font-bold text-[#8a8a8f] uppercase">Approximate Budget Monthly</label>
                    <select
                      value={enquiryForm.budget}
                      onChange={(e) => setEnquiryForm(prev => ({ ...prev, budget: e.target.value }))}
                      className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-indigo-500 cursor-pointer"
                    >
                      <option>$2.5k - $5k</option>
                      <option>$5k - $10k</option>
                      <option>$10k - $30k</option>
                      <option>$30k +</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] sm:text-xs font-mono font-bold text-[#8a8a8f] uppercase">Specific Scope / Description</label>
                  <textarea
                    rows={3}
                    placeholder="Describe specific milestones..."
                    value={enquiryForm.desc}
                    onChange={(e) => setEnquiryForm(prev => ({ ...prev, desc: e.target.value }))}
                    className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-3 text-xs outline-none focus:border-zinc-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (enquiryForm.name && enquiryForm.email) {
                      setEnquirySent(true);
                    }
                  }}
                  disabled={!enquiryForm.name || !enquiryForm.email}
                  className="w-full bg-neutral-900 hover:bg-[#151515] active:scale-95 disabled:opacity-40 text-white font-sans text-xs uppercase tracking-widest font-extrabold py-4 rounded-xl cursor-pointer transition-all text-center block mt-2"
                >
                  Transmit secure project enquiry file
                </button>

              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-zinc-50 border border-zinc-200 p-8 rounded-3xl space-y-6 text-center shadow-lg"
              >
                <div className="w-16 h-16 bg-[#080808] border border-neutral-800 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#8a8a8f] uppercase block">TRANSMISSION ENCRYPTED</span>
                  <h3 className="text-2xl font-bold text-neutral-900 tracking-tight">Your enquiry is dispatched!</h3>
                  <p className="text-zinc-505 text-xs sm:text-[13px] leading-relaxed font-light">
                    Thanks {enquiryForm.name}. A strategic partner has been notified. We will review your conversion audit goals and dispatch an official proposal packet to <strong className="text-black font-semibold">{enquiryForm.email}</strong>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onBack}
                  className="bg-[#080808] hover:bg-[#151515] text-[#F5F5F5] font-sans text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full cursor-pointer transition-colors"
                >
                  Back to workspace
                </button>
              </motion.div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
