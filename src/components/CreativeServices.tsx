import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface ServiceItem {
  name: string;
  detail: string;
  badge?: string;
}

interface ServiceCategory {
  title: string;
  accentColor: string;
  specialty: string; // 3-word specialty as requested
  items: ServiceItem[];
}

interface CreativeServicesProps {
  onGetServices?: () => void;
}

export default function CreativeServices({ onGetServices }: CreativeServicesProps) {
  const categories: ServiceCategory[] = [
    {
      title: "Paid Advertising",
      accentColor: "#1F1F1F", // Ultimate clean premium charcoal grey/black
      specialty: "Convert Traffic Fast", // Strict 3-word specialty
      items: [
        { name: "Meta Ads", detail: "Expert scale on Facebook & Instagram with hyper-optimized custom lookalikes.", badge: "Scale" },
        { name: "Google Ads", detail: "High-intent search, performance max & shopping campaigns targeting ready buyers.", badge: "ROI-Focused" },
        { name: "TikTok Ads", detail: "Immersive short-form social hooks designed for virality and high click-throughs.", badge: "Viral" },
        { name: "YouTube Ads", detail: "High-retention cinematic video targeting engaged, premium viewing audiences.", badge: "Cinematic" }
      ]
    },
    {
      title: "SEO & Local",
      accentColor: "#1F1F1F", // Ultimate clean premium charcoal grey/black
      specialty: "Dominate Organic Search", // Strict 3-word specialty
      items: [
        { name: "Search Engine Optimization", detail: "Comprehensive on-page, speed tune-ups, and data-backed semantic index updates.", badge: "Organic" },
        { name: "Google Business Profile", detail: "Maximize map pack visibility, direct call volume, and localized searches.", badge: "Maps" },
        { name: "Local SEO", detail: "Target regional ready-to-buy audiences with localized content landing pages.", badge: "Targeted" },
        { name: "Link Building", detail: "High-authority naturally acquired secondary reference profiles to elevate domain power.", badge: "Authority" }
      ]
    },
    {
      title: "Social Media",
      accentColor: "#1F1F1F", // Ultimate clean premium charcoal grey/black
      specialty: "Viral Brand Authority", // Strict 3-word specialty
      items: [
        { name: "Social Media Marketing", detail: "Cohesive multi-channel voice development, visual grid architecture and calendar execution.", badge: "100% Custom" },
        { name: "Content Creation", detail: "High-contrast photography, premium graphics, and tailored brand assets.", badge: "Stunning" },
        { name: "Short-Form Video", detail: "Highly viral Reels, Shorts & TikTok formats fully edited with trending audios.", badge: "Hot" },
        { name: "Social Media Audit", detail: "Deep performance indexing, demographic breakdowns, and speed improvement audits.", badge: "Free" }
      ]
    },
    {
      title: "Development",
      accentColor: "#1F1F1F",
      specialty: "Build Scalable App",
      items: [
        { name: "Web Development", detail: "Fast, responsive web applications built with TypeScript, Next.js, and modern tech.", badge: "Next.js" },
        { name: "App Development", detail: "Native or cross-platform iOS and Android applications to capture mobile markets.", badge: "Mobile" },
        { name: "Landing Page Design", detail: "High-integrity landing structures crafted specifically to convert traffic into sales.", badge: "Conversion" },
        { name: "E-commerce Store", detail: "Turnkey digital flagship stores optimized on Shopify, WooCommerce, or Squarespace.", badge: "Shopify/Woo" }
      ]
    },
    {
      title: "Branding & Creative",
      accentColor: "#1F1F1F",
      specialty: "Craft Visual Brand",
      items: [
        { name: "Brand Strategy", detail: "Market positioning, distinct brand messaging, and audience persona development.", badge: "Strategic" },
        { name: "Graphic Design", detail: "Stunning visual illustrations, marketing print designs, and digital assets.", badge: "Creative" },
        { name: "Ad Creative Design", detail: "High-click banner layouts, interactive dynamic layouts, and static ad variations.", badge: "High-ROI" },
        { name: "Video Production", detail: "Professional editing, color grading, motion graphics, and rich brand storytelling.", badge: "Cinematic" }
      ]
    },
    {
      title: "Email & Automation",
      accentColor: "#1F1F1F",
      specialty: "Automated Growth Flow",
      items: [
        { name: "Email Marketing", detail: "Compelling newsletters and automated high-conversion campaigns.", badge: "Retention" },
        { name: "SMS Marketing", detail: "High-impact, immediate-delivery texts designed to convert in-the-moment buyers.", badge: "Direct" },
        { name: "Marketing Automation", detail: "Sophisticated behavioral flows, drip campaigns, and cart recovery sequences.", badge: "Hands-Free" },
        { name: "GHL / CRM Setup", detail: "Pipeline configuration, database cleaning, and automation flow optimization.", badge: "Data-Driven" }
      ]
    }
  ];

  return (
    <section 
      id="creative-services-minimalist-section"
      className="w-full bg-[#fafafa] pt-10 pb-16 sm:pt-12 sm:pb-20 border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12">
        
        {/* Header containing Minimalist Label and Accent Indicators */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-200/80">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center space-x-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1F1F1F]" />
              <span className="text-xs sm:text-[13px] font-mono uppercase tracking-widest font-extrabold text-neutral-500">
                Main Offerings & Specialties
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-neutral-950 tracking-tight leading-tight">
              Creative Services
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base font-sans font-medium">
              We engineer custom strategic pipelines tailored specifically to break your conversion bottlenecks and accelerate recurring growth.
            </p>
          </div>
          
          <div className="flex items-center text-xs font-mono font-bold text-zinc-400 select-none bg-white py-1.5 px-3 rounded-lg border border-zinc-200">
            <span>Interactive Node View</span>
          </div>
        </div>

        {/* Responsive Grid representing category blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {categories.map((category, catIdx) => {
            return (
              <motion.div
                key={catIdx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="bg-white border border-zinc-200 rounded-xl p-6 shadow-xs relative overflow-hidden transition-all duration-300 hover:border-zinc-300 hover:shadow-md flex flex-col justify-between min-h-[460px]"
              >
                {/* Visual Top Highlight Ribbon with black/charcoal tone */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1 bg-[#1F1F1F]" 
                />

                {/* Category Header without description or sys-module tag */}
                <div className="space-y-2 pt-2">
                  <h3 className="text-xl sm:text-2xl font-sans font-bold text-neutral-950 tracking-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Highly Visualized Diagrammatic Directory Tree representation */}
                <div className="my-6 space-y-2 relative pl-1">
                  
                  {/* Subtle continuous vertical guide line */}
                  <div className="absolute left-4.5 top-0 bottom-4.5 w-[1px] bg-zinc-200" />

                  {category.items.map((item, itemIdx) => {
                    const isLast = itemIdx === category.items.length - 1;
                    return (
                      <div key={itemIdx} className="group/item relative flex items-start space-x-3 select-none">
                        
                        {/* Custom visual tree branch line matching ├── and └── strictly in CSS */}
                        <div className="relative w-9 h-7 shrink-0 flex items-center justify-center">
                          {/* Horizontal connection elbow branch */}
                          <div className="absolute left-3.5 top-3 w-4 h-[1px] bg-zinc-300 group-hover/item:bg-neutral-800 transition-colors" />
                          
                          {/* Corner vertical branch stub for the last item to override continuous line */}
                          {isLast && (
                            <div className="absolute left-3.5 top-0 h-3 w-[1px] bg-zinc-200" />
                          )}
                          
                          {/* Visual Indicator node */}
                          <div className="absolute left-7 w-1.5 h-1.5 rounded-full bg-zinc-300 transition-all duration-300 group-hover/item:scale-125 group-hover/item:bg-neutral-900" />
                        </div>

                        {/* Interactive Text & Data Node details snippet with reduced border radius */}
                        <div className="flex-1 bg-zinc-50/50 hover:bg-neutral-950 hover:text-white rounded-lg p-2.5 px-3 border border-zinc-200/60 hover:border-neutral-900 transition-all duration-300 shadow-3xs cursor-default flex flex-col space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs sm:text-[13px] font-mono font-bold text-neutral-900 group-hover/item:text-white transition-colors leading-none">
                              {item.name}
                            </span>
                            
                            {item.badge && (
                              <span className="text-[9px] font-mono uppercase font-extrabold text-neutral-400 tracking-wider group-hover/item:text-white/60 leading-none">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          
                          <p className="text-[10.5px] leading-relaxed text-zinc-500 group-hover/item:text-zinc-300 font-sans font-medium transition-colors line-clamp-2">
                            {item.detail}
                          </p>
                        </div>

                      </div>
                    );
                  })}

                </div>

                {/* Footer Action of Card: Displays Specialty in 3 words and interactive form trigger button styled EXACTLY like the reference mockup */}
                <div className="pt-4 border-t border-zinc-150 flex items-center justify-between">
                  <span className="text-[11.5px] font-sans font-bold text-neutral-800 tracking-wide bg-zinc-100 px-2.5 py-1 rounded">
                    {category.specialty}
                  </span>
                  
                  <button
                    type="button"
                    onClick={onGetServices}
                    className="inline-flex items-center space-x-2 bg-[#1F1F1F] hover:bg-neutral-900 text-white text-xs font-sans tracking-tight font-medium py-1.5 pl-4 pr-1.5 rounded-full transition-all duration-300 active:scale-95 select-none cursor-pointer"
                  >
                    <span>Get Services</span>
                    <div className="bg-white w-5.5 h-5.5 rounded-full flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-3 h-3 text-neutral-950 stroke-[2.5]" />
                    </div>
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
